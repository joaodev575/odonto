import express from "express";
import { prisma } from "../lib/prisma";

const router = express.Router();

router.post("/login", async (req, res) => {

    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        });
    }

    const user = await prisma.login.findUnique({
        where: {
            username
        }
    });

    if (!user) {
        return res.status(401).json({
            message: "Usuário não encontrado"
        });
    }

    if (user.password !== password) {
        return res.status(401).json({
            message: "Senha incorreta"
        });
    } else {
        return res.status(200).json({
            message: "Login successful",
            redirectTo: "/dashboard"
        });
    }

});

export default router;