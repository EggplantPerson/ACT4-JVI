const express = require("express");
const Product = require("../models/Product");
const verifyToken = require("../config/verifyToken");

const router = express.Router();

//CREATE (admin)
router.post("/", verifyToken, async(req,res) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({message:"Acceso denegado"});
    }
    const products = await Product.create(req.body);
    res.status(201).json(products);
});
//READ ALL
router.get("/", verifyToken, async(req,res) => {
    const products = await Product.find();
    res.status(200).json(products);
});
//READ ONE
router.get("//:id", verifyToken, async(req,res) => {
    const products = await Product.findById(req.params.id);
    res.status(200).json(products);
});
//UPDATE
router.put("/:id", verifyToken, async(req,res) => {
    const {role} = req.user

    //Modificar  sólo stock para usuario
    if (role == "user") {
        if (req.body.price || req.body.name) {
            return res.status(403).json({message: "No puedes modificar el precio o el nombre"});
        }
        const products = await Product.findByIdAndUpdate(
            req.params.id,
            {stock: req.body.stock},
            {new: true}
        );
        return res.status(200).json(products);
    }
    if (role == "admin") {
        const products = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true}
        );
        return res.status(200).json(products);
    }
    res.status(403).json({message:"Acceso denegado"});
});
//DELETE (admin)
router.delete("/:id", verifyToken, async(req,res) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({message:"Acceso denegado"});
    }
    await Product.findByIdAndDelete(req.params.id);
    res.status(204).send();
});

module.exports = router;