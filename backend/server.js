import Database from "better-sqlite3";
import express from "express";
import cors from "cors";
import dotenv from 'dotenv';

// load env (PG_URI etc.) as early as possible
dotenv.config();

import { createRequire } from 'module';
const app = express();
app.use(cors());
app.use(express.json());

// auth routes (register/login) — import after env is loaded
const authModule = await import('./routes/auth.js');
const authRouter = authModule.default;
app.use('/api/auth', authRouter);

const PORT = 4000;
const db = new Database("reviews.db");
db.pragma('journal_mode = WAL');

// respond to requests from main dashboard
// send back list of classes
app.get('/api/main', (req, res) => {
    const this_date = new Date();
    const this_year = this_date.getFullYear();
    let info = db.prepare(
        `SELECT 
        json_group_array(DISTINCT fcc.fcc_requirement) AS fcc_requirements, 
        json_group_array(DISTINCT fcc.fcc_requirement_group) AS fcc_requirement_groups, 
        fcc.subject_course, fcc.subject_course2, fcc.course_title,
        AVG(review.overall) AS avg_rating, COUNT(review.course) AS num_reviews
        FROM fcc 
        LEFT JOIN review ON fcc.subject_course = review.course
        GROUP BY fcc.subject_course`
    ).all();
    let professors = db.prepare(
        `SELECT
        subject_course,
        json_group_array(DISTINCT primary_instructor_name ORDER BY term DESC) AS professors
        FROM courses
        WHERE subject_course IN (SELECT DISTINCT subject_course FROM fcc)
        AND academic_year > ?
        GROUP BY subject_course`
    ).all(this_year - 2); // FIXME - this parameter doesn't actually filter out old profs
    const professorMap = new Map(
        professors.map(item => [
            item.subject_course,
            JSON.parse(item.professors).filter(Boolean)
        ])
    );
    const results = info.map(item => ({
        ...item,
        professors: professorMap.get(item.subject_course) || null
    }));

    res.json(results);
});

// respond to requests from class review pages
// receive course number
// send back reviews for course
app.get('/api/reviews', (req, res) => {
    console.log("Here????")
    const class_id = req.body.id;
    // FIXME - send fcc group as well
    const class_title = db.prepare(
        `SELECT course_title FROM fcc WHERE subject_course LIKE '${class_id}%'`
    ).get();
    const num_reviews = db.prepare(
        `SELECT COUNT(*) FROM review WHERE course LIKE '${class_id}%'`
    ).get();
    const avg_rating = db.prepare(
        `SELECT AVG(overall) FROM review WHERE course LIKE '${class_id}%'`
    ).get();

    const ratings = ["difficulty", "learning", "participation", "workload"];
    const category_ratings = ratings.map(category => {
        const rating = db.prepare(
            `SELECT AVG(${category}) FROM review WHERE course LIKE '${class_id}%'`
        ).get();
        return Object.values(rating)[0];
    });

    const reviews = db.prepare(
        `SELECT * FROM review WHERE course LIKE '${class_id}%'`
    ).all();

    // FIXME - category ratings going unused
    let results = [{
        subject_course: class_id,
        course_title: Object.values(class_title)[0],
        num_reviews: Object.values(num_reviews)[0],
        avg_rating: Object.values(avg_rating)[0],
        category_ratings: category_ratings,
        reviews: reviews,
    }]
    // console.log(JSON.stringify(results, null, 2));
    console.log(results)
    res.json(results);
});

// respond to requests from form submission
// receive review from form
// add review to review table
app.post('/api/form/submit', (req, res) => {
    const review = Object.values(req.body).map((v) => `'${v}'`).join(', ');
    db.prepare(`INSERT INTO review VALUES (${review})`).run();
    res.json({ ack: "" });
});

// respond to requests from form prof dropdown
// send all Taylor professors to display on form
app.get('/api/form/professors', (req, res) => {
    const this_year = (new Date()).getFullYear();
    const professors = db.prepare(
        `SELECT DISTINCT primary_instructor_name FROM courses 
        WHERE academic_year > '${this_year - 5}' ORDER BY primary_instructor_name ASC`
    ).all();
    const prof_list = professors.map((v) => v.primary_instructor_name).filter(Boolean);
    const formatted_prof_list = prof_list.map((v) => {
        const arr = v.split(", ");
        if (arr.length == 2) {
            return `${arr[1]} ${arr[0]}`;
        }
        return arr[0];
    });
    res.json({ profs: formatted_prof_list });
});

app.listen(PORT, () => {
    console.log("server running on", PORT);
});