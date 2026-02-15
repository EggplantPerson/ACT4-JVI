const express = require("express");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const verifyToken = require("../config/verifyToken");
const bcrypt = require("bcrypt");

const router = express.Router();

//REGISTRO
router.post("/register", async(req,res) => {
    const {name,email,password,role} = req.body;
    const hashedPassword = await bcrypt.hash(password,10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: role || "user"
    });
    res.status(201).json(user);
});
//READ ALL
router.get("/", async(req,res) => {
    const users = await User.find();
    res.status(200).json(users);
});
//READ ONE
router.get("/:id", async(req,res) => {
    const user = await User.findById(req.params.id);
    res.status(200).json(user);
});
//UPDATE
router.put("/:id", async(req,res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new: true}
    );
    res.status(200).json(user);
});
//DELETE
router.delete("/:id", async(req,res) => {
    await User.findByIdAndDelete(req.params.id);
    res.status(204).send();
});

//LOGIN
router.post("/login",async(req,res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email});

        if (!user) {
            return res.status(401).json({message: "Credenciales inválidas"});
        }

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
            return res.status(401).json({message: "Credenciales inválidas"});
        }
        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role
            },
            "secreto123",
            {expiresIn: "1h"}
        );
        res.status(200).json({message:"Login exitoso", token});
    } catch(error) {
        res.status(500).json({
            message: "Error en el servidor",
            error: error.message
        });
    }
});

module.exports = router;