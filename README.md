# Blog Management System

## Project Overview

Blog Management System is a web application developed using Node.js, Express.js, MongoDB, and EJS. This project allows users to register, log in, create blog articles, view articles, and manage their own content. Authentication is implemented using JWT (JSON Web Token) and Cookies.

---

## Features

* User Registration
* User Login
* JWT Authentication
* Cookie-Based Authentication
* User Logout
* Create Articles
* View All Articles
* View My Articles
* Comment System
* MongoDB Database Integration
* Population of Related Data
* Multi-User Support
* Responsive User Interface
* Role-Based Access Control (Admin/User)

---

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* EJS
* JWT (jsonwebtoken)
* Cookie Parser
* Body Parser
* bcryptjs
* CSS

---

## Project Structure

BlogProject-exame/

├── controllers/

├── middleware/

├── models/

├── routes/

├── views/

├── public/

├── app.js

└── package.json

---

## Database Collections

### Users

* username
* email
* password
* role

### Articles

* title
* content
* author

### Comments

* message
* article
* user

---

## Authentication Flow

1. User registers an account.
2. Password is encrypted using bcryptjs.
3. User logs in using email and password.
4. JWT token is generated.
5. Token is stored in cookies.
6. Protected routes verify JWT token.
7. User can logout and clear cookies.

---

## Installation

### Install Dependencies

npm install

### Start Project

npm start

### Open Browser

http://localhost:9000

---

## Author

Student Project

Developed using Node.js, Express.js, MongoDB, JWT Authentication, and EJS.

screeen shorts<img width="1903" height="1010" alt="Screenshot 7" src="https://github.com/user-attachments/assets/c9a15b88-bbbf-4b10-8a65-bb8ebfe80867" />
<img width="1907" height="1024" alt="Screenshot 6" src="https://github.com/user-attachments/assets/6be34d19-68c4-401f-bd58-1b11ac05daf0" />
<img width="1899" height="951" alt="Screenshot 5" src="https://github.com/user-attachments/assets/0cd24b7e-1a26-4691-9105-a2ddd34ac922" />
<img width="1902" height="960" alt="Screenshot 4" src="https://github.com/user-attachments/assets/dae8a9d6-e425-4ea6-ab5f-2ebfe435e623" />
<img width="1907" height="975" alt="Screenshot 3" src="https://github.com/user-attachments/assets/5460b8b0-5518-48cb-a44e-0d4d8f1c7f3b" />
<img width="1906" height="966" alt="Screenshot 2" src="https://github.com/user-attachments/assets/3137e927-ae4a-4d97-90c6-302412ea743d" />
<img width="1907" height="949" alt="Screenshot 1" src="https://github.com/user-attachments/assets/0da0fce5-c3cb-4ddf-b376-0b2a0cea9c22" />
