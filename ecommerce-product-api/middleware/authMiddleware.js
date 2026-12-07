
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {

    try {

        // Get token from request headers
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. No token provided"
            });
        }

        // Extract token from Bearer header
        const token = authHeader.split(" ")[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Store user information
        req.user = decoded;

        next();

    } catch (error) {

        console.log("JWT Error:", error.message);

        res.status(401).json({
            message: "Invalid or expired token"
        });

    }
};

module.exports = protect;
