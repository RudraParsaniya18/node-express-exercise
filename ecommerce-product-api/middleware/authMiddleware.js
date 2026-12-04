const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {

    try {

        // Get token from request headers
        const token = req.headers.authorization;

        if (!token) {
            return res.status(401).json({
                message: "Access denied. No token provided"
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Store user information in request
        req.user = decoded;

        // Move to next middleware or controller
        next();

    } catch (error) {

        res.status(401).json({
            message: "Invalid or expired token"
        });

    }
};

module.exports = protect;