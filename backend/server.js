import Database from "better-sqlite3";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;
const db = new Database("reviews.db");
db.pragma('journal_mode = WAL');

// respond to requests from main dahsboard
// send back list of classes
app.get('/api/main', (req, res) => {
    let results = db.prepare(`SELECT fcc_requirement, fcc_requirement_group, subject_course, subject_course2, course_title FROM fcc`).all();
    let new_results = results.map(item => {
        const avg_rating = db.prepare(`SELECT AVG(overall_rating) FROM review WHERE course_number LIKE '${item.subject_course}%'`).get();
        const num_reviews = db.prepare(`SELECT COUNT(*) FROM review WHERE course_number LIKE '${item.subject_course}%'`).get();
        item.avg_rating = Math.round(Object.values(avg_rating)[0] * 10) / 10;
        item.num_reviews = Object.values(num_reviews)[0];
        return item;
    });
    // console.log(results);
    res.json(results);
});

// respond to requests from class review pages
// receive course number
// send back reviews for course
app.post('/api/reviews', (req, res) => {
    const class_id = req.body.id;
    const class_title = db.prepare(`SELECT course_title FROM fcc WHERE subject_course LIKE '${class_id}%'`).get();
    const avg_rating = db.prepare(`SELECT AVG(overall_rating) FROM review WHERE course_number LIKE '${class_id}%'`).get();
    const ratings = ["writing_rating", "reading_rating", "difficulty_rating", "hw_load_rating", "test_heavy_rating"];
    let category_ratings = [];
    ratings.forEach((v, i) => {
        const rating = db.prepare(`SELECT AVG(${v}) FROM review WHERE course_number LIKE '${class_id}%'`).get();
        category_ratings[i] = Object.values(rating)[0];
    });

    const num_reviews = db.prepare(`SELECT COUNT(*) FROM review WHERE course_number LIKE '${class_id}%'`).get();
    const reviews = db.prepare(`SELECT * FROM review WHERE course_number LIKE '${class_id}%'`).all();

    let results = [{
        subject_course: class_id,
        course_title: Object.values(class_title)[0],
        num_reviews: Object.values(num_reviews)[0],
        avg_rating: Object.values(avg_rating)[0],
        category_ratings: category_ratings,
        reviews: reviews,
    }]
    // console.log(JSON.stringify(results, null, 2));
    res.json(results);
});

app.listen(PORT, () => {
    console.log("server running on", PORT);
});