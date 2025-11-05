import fs from 'fs';
import csv from 'csv-parser';
import sqlite3 from 'sqlite3';

const createTable = async (file, table_name) => {
    return new Promise((resolve, reject) => {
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
                        statement.run(Object.values(r), (err) => {
                            if (err) reject(err);
                            resolve();
                        });
                    });
                    statement.finalize();

                    // print all rows
                    db.each(`SELECT * FROM ${table_name}`, (err, row) => {
                        console.log(row);
                    });
                });
            });
    });
}

const db = new sqlite3.Database('reviews.db');
let results;
(async () => {
    try {
        results = await createTable('fcc_data.csv', 'fcc');
        results = await createTable('course_sections.csv', 'courses');
        results = await createTable('course_reviews_2000.csv', 'review');
    } catch (err) {
        console.log(err);
    } finally {
        db.close();
    }
})();