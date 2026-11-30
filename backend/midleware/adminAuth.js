
import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
    try {
        const token = req.headers.token;

        console.log("Token received:", !!token);

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token Missing"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        console.log("Decoded token:", decoded);

        if (decoded.role !== "admin") {
            return res.status(401).json({
                success: false,
                message: "Not an Admin Token"
            });
        }

        next();

    } catch (error) {
        console.log("JWT ERROR:", error.message);

        return res.status(401).json({
            success: false,
            message: error.message
        });
    }
};

export default adminAuth;
