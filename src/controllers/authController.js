import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { findbyemail, createuser } from "../models/user.js";

export const register = async (req, res) => {
    const { name, email, password } = req.body;
    const [exist] = await findbyemail(email);
    if (exist.length) return res.status(400).json({ msg: "email sudah digunakan" });

    const hashed = await bcrypt.hash(password, 10);
    await createuser(name, email, hashed);

    res.json({ msg: "registrasi berhasil" });
};

export const login =  async (req, res) => {
    const { email, password } = req.body;

    const [user] = await findbyemail(email);
    if (!user.length) return res.status(400).json({ msg: "email tidak ditemukan" });

    const valid = await bcrypt.compare(password, user[0].password);
    if (!valid) return res.status(400).json({ msg: "password salah" });

    const token = jwt.sign(
        { id: user[0].id, role: user[0].role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" } 
    )

    res.json({ msg: "login berhasil", token });
};