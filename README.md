AuthUser is a fullstack demonstration of user authentication and database updates built with the MERN stack (MongoDB, Express, React, Node.js).
It showcases how a user can register, login, and update their profile (name, email, password) individually, with changes reflected directly in the database.

Tech used:-
Frontend: React, Axios, React Router, React Toastify
Backend: Node.js, Express, MongoDB, Mongoose, bcryptjs, jsonwebtoken, dotenv.

How this works:-
Register/Login: Users create an account or login.
JWT Authentication: Logged-in users receive a token stored in the browser.
Profile Update: Users can update email, password, or name.
Database Update: Changes are saved directly in MongoDB.

For security:-
Passwords are hashed before storing in the database.
JWT tokens are used for secure communication.

