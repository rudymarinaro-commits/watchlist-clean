import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const router = Router();
const prisma = new PrismaClient();

// Registrazione utente
router.post("/register", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Email e password sono obbligatori" });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
        return res.status(400).json({ error: "Email già registrata" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: {
            email,
            password: hashedPassword,
        },
    });

    req.session.userId = user.id;
    return res.json({ message: "Registrazione avvenuta", userId: user.id });
});

// Login utente
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        return res.status(400).json({ error: "Credenziali non valide" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
        return res.status(400).json({ error: "Credenziali non valide" });
    }

    req.session.userId = user.id;
    return res.json({ message: "Login effettuato", userId: user.id });
});

// Logout
router.post("/logout", (req, res) => {
    req.session.destroy(() => {
        res.json({ message: "Logout ok" });
    });
});

export default router;
