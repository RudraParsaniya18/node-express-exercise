const authorizeAdmin = (req, res, next) => {

    // Check whether user is admin
    if (req.user.role !== "admin") {

        return res.status(403).json({
            message: "Access denied. Admin only"
        });

    }

    // Allow admin to continue
    next();
};

module.exports = authorizeAdmin;