import fs from 'fs';
import csv from 'csv-parser';
import sqlite3 from 'sqlite3';

function table_from_csv(file, table_name) {
    // get reference to database
    const db = new sqlite3.Database('reviews.db');

    let columns;
    const rows = [];

    // read from csv file
    fs.createReadStream(file)
        .pipe(csv())
        .on('headers', (headers) => { // retrieve csv headers
            columns = headers;
            // generate text of SQL commands
            const cols = columns.map((h) => `${h} BLOB`).join(', ');
            // create table with columns for each header
            db.run(`CREATE TABLE IF NOT EXISTS ${table_name} (${cols})`, (err) => {
                if (err) return console.error(err.message);
            });
        })
        .on('data', (row) => rows.push(row)) // retrieve csv data
        .on('end', () => {
            // ensure database operations are performed sequentially
            db.serialize(() => {
                const placeholders = columns.map(() => '?').join(', ');
                const statement = db.prepare(`INSERT INTO ${table_name} (${columns.join(', ')}) VALUES (${placeholders})`);

                // insert data into table row by row
                rows.forEach((r) => {
                    statement.run(Object.values(r));
                });
                statement.finalize();

                // print all rows
                db.each(`SELECT * FROM ${table_name}`, (err, row) => {
                    console.log(row);
                });
                db.close(); // close database
            });
        });
}

table_from_csv('fcc_data.csv', 'fcc');
table_from_csv('course_sections.csv', 'courses');