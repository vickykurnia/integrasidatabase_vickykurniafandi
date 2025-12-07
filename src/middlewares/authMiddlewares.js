import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
    const Header = req.headers.authorization;
    if (!Header) return res.status(401).json({ msg: "token diperlukan" });

    const token = Header.split(" ")[1];
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    }
    catch  {
        res.status(401).json({ msg: "token tidak valid" });
    }
}
