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
    res.json(results);
});

// respond to requests from class review pages
// receive course number
// send back reviews for course
app.post('/api/reviews', (req, res) => {
    const { class_id } = req.body;
    console.log(class_id);
    const class_titles = db.prepare(`SELECT DISTINCT course FROM courses WHERE subject_course LIKE '${class_id}%'`).all();
    const stmt = db.prepare(`SELECT AVG(?) FROM review WHERE course_number LIKE '${class_id}%'`);
    const ratings = ["overall_rating", "writing_rating", "reading_rating", "difficulty_rating", "hw_load_rating", "test_heavy_rating"];
    const avg_rating = stmt.get("overall_rating");
    let category_ratings = [];
    ratings.forEach((v, i) => {
        category_ratings[v] = stmt.get(v);
    });

    const num_reviews = db.prepare(`SELECT COUNT(*) FROM review WHERE course_number LIKE '${class_id}%'`).get();
    const reviews = db.prepare(`SELECT * FROM review WHERE course_number LIKE '${class_id}%'`).all();

    let results = {
        subject_course: class_id,
        course_title: class_titles,
        num_reviews: num_reviews,
        avg_rating: avg_rating,
        category_ratings: category_ratings,
        reviews: reviews,
    }
    console.log(results);
    res.json(results);
});

app.listen(PORT, () => {
    console.log("server running on", PORT);
});