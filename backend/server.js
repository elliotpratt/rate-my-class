import Database from "better-sqlite3";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;
const db = new Database("reviews.db");
db.pragma('journal_mode = WAL');

// Example route
app.get('/', (req, res) => {
    res.send('Hello, world!');
});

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

app.listen(PORT, () => {
    console.log("server running on", PORT);
});