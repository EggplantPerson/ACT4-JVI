function isAdmin(req,res) {
    if (req.user.role !== "admin") {
        return res.status(403).json({message: "Accceso denegado: solo admins"});
    }
    next();
}
module.exports = isAdmin;