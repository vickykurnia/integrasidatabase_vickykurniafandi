import db from "../config/db.js";

export const findbyemail = async (email) => 
    await db.query("SELECT * FROM users WHERE email = ?", [email]);

export const createuser = async (name, email, hashed) =>
    await db.query(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
         [name, email, hashed]
        );