import sqlite3 from "sqlite3";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 4000;
const db = new sqlite3.Database("reviews.db");

const fetchAll = async (db, sql, params) => {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
        if (err) reject(err);
            resolve(rows);
        });
    });
};

// Example route
app.get('/', (req, res) => {
    res.send('Hello, world!');
});

app.get('/api/main', async (req, res) => {
    try {
        let sql = `SELECT fcc_requirement, fcc_requirement_group, subject_course, subject_course2, course_title FROM fcc`;
        const results = await fetchAll(db, sql, []);
        res.json(results);
    } catch (err) {
        console.error('Error fetching data:', err);
        res.status(500).json({ error: 'Failed to fetch data' });
    }
});

// (async () => {
//     const db = new sqlite3.Database("reviews.db");

//     // fetch all products
//     let fcc_sql = `SELECT fcc_requirement, fcc_requirement_group, subject_course, subject_course2, course_title FROM fcc`;
//     let products;

//     try {
//         products = await fetchAll(db, fcc_sql);
//         console.log(products);
//     } catch (err) {
//         console.log(err);
//     } finally {
//         try {
//             products.forEach((v, i) => {
//                 const blah = v['subject_course'];
//                 (async () => {
//                     let courses_sql = `SELECT DISTINCT subject_course, section_credit_hours FROM courses WHERE subject_course LIKE '${blah}%'`;
//                     const thing = await fetchAll(db, courses_sql);
//                     console.log(thing);
//                 })();
//             });
//         } catch (err) {
//             console.log(err);
//         } finally {
//             db.close();
//         }
//     }
// })();

app.listen(PORT, () => {
    console.log("server running on", PORT);
});