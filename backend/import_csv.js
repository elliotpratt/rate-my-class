import fs from 'fs';
import csv from 'csv-parser';
import Database from 'better-sqlite3';

function createTable(file, table_name) {
    let columns;
    const rows = [];

    return new Promise((resolve, reject) => {
        // read from csv file
        fs.createReadStream(file)
        .pipe(csv())
        .on('headers', (headers) => { // retrieve csv headers
            columns = headers;
            // generate text of SQL commands
            const cols = columns.map((h) => `${h} BLOB`).join(', ');
            // create table with columns for each header
            db.prepare(`DROP TABLE IF EXISTS ${table_name}`).run();
            db.prepare(`CREATE TABLE ${table_name} (${cols})`).run();
        })
        .on('data', (row) => rows.push(row)) // retrieve csv data
        .on('end', () => {
            const placeholders = columns.map(() => '?').join(', ');
            const stmt = db.prepare(`INSERT INTO ${table_name} (${columns.join(', ')}) VALUES (${placeholders})`);

            // insert data into table row by row
            rows.forEach((r) => {
                stmt.run(Object.values(r));
            });

            // print all rows
            // const results = db.prepare(`SELECT * FROM ${table_name}`).all()
            // console.log(results);

            resolve();
        });
    });
}

const db = new Database("reviews.db");

await createTable('fcc_data.csv', 'fcc');
const num_fcc_rows = db.prepare(`SELECT COUNT(*) FROM fcc`).get();
console.log("FCC: ", num_fcc_rows);

await createTable('course_sections.csv', 'courses');
const num_courses_rows = db.prepare(`SELECT COUNT(*) FROM courses`).get();
<<<<<<< backend/import_csv.js
console.log("Courses: ", num_courses_rows);

await createTable('course_reviews_2000.csv', 'review');
const num_review_rows = db.prepare(`SELECT COUNT(*) FROM review`).get();
console.log("Reviews: ", num_review_rows);
=======
console.log("Courses: ", num_courses_rows);
>>>>>>> backend/import_csv.js
