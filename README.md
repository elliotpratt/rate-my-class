# RateMyClass

## Demo
The demo video can be found at this link: [RateMyClass demo](https://drive.google.com/file/d/1CopdO9MI1seqpOybTM0_eXE60sboBUtu/view?usp=drive_link)

## Frontend
Run `npm run dev` in the `frontend/` directory to start the frontend.

## Backend
If this is your first time using the backend or if any of the CSV files in `backend/` have been updated, run `node import_csv.js` in the `backend/` directory to create / update the SQLite tables for course info and student reviews.  

Run `npm start` in the `backend/` directory to start the backend.

## PostgreSQL database
You must have PostgreSQL running for user authentication.
See `backend/README_AUTH.md` and `backend/README_DB_TESTING.md` for setup and use instructions.

## Dependencies
Run `npm ci` in both the `frontend/` and `backend/` directories to install all the needed dependencies for the project.