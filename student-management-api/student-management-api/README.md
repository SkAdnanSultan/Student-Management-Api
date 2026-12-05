# Student Management REST API

A beginner-friendly CRUD REST API built with Node.js, Express.js and MySQL.

## Requirements
- Node.js and npm
- MySQL Server (or XAMPP with MySQL)
- Postman

## 1. Create the database
Open MySQL Workbench or phpMyAdmin and run the contents of `database.sql`.
This creates the `student_management` database and `students` table.

## 2. Configure environment variables
Copy `.env.example` to a new file named `.env`.
Update `DB_PASSWORD` with your own MySQL password. If your MySQL root account
has no password, leave the value after `=` blank.

## 3. Install packages
Open a terminal in this project folder and run:

```bash
npm install
```

## 4. Start the server
For normal use:

```bash
npm start
```

For development with automatic restart:

```bash
npm run dev
```

You should see: `Server running at http://localhost:3000`

## 5. Check database connection
Open this URL in a browser or send a GET request in Postman:

`http://localhost:3000/api/health`

Expected response:

```json
{
  "server": "OK",
  "database": "Connected"
}
```

## 6. Test APIs in Postman

Base URL: `http://localhost:3000/api/students`

### Register a student
- Method: POST
- URL: `http://localhost:3000/api/students`
- Body > raw > JSON:

```json
{
  "name": "Amit Das",
  "email": "amit@example.com",
  "course": "B.Tech CSE",
  "age": 21
}
```

### Retrieve all students
- Method: GET
- URL: `http://localhost:3000/api/students`

### Retrieve one student
- Method: GET
- URL: `http://localhost:3000/api/students/1`

Replace `1` with the student's actual ID.

### Update a student
- Method: PUT
- URL: `http://localhost:3000/api/students/1`
- Body > raw > JSON:

```json
{
  "name": "Amit Kumar Das",
  "email": "amit@example.com",
  "course": "B.Tech CSE",
  "age": 22
}
```

### Delete a student
- Method: DELETE
- URL: `http://localhost:3000/api/students/1`

Replace `1` with the ID you want to delete.

## API summary

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/students` | Register student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve one student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |
| GET | `/api/health` | Check server and database |

## Common problems
- **Access denied for user:** Check `DB_USER` and `DB_PASSWORD` in `.env`.
- **Unknown database:** Run `database.sql` in MySQL.
- **ECONNREFUSED:** Make sure the MySQL service is running.
- **Port already in use:** Change `PORT` in `.env`, for example to `3001`.
- **Duplicate email:** Each student must have a unique email address.

Use parameterized SQL queries (the `?` placeholders in this project) rather than
building SQL statements by joining user input. Keep your `.env` file private.
