import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// Middleware di protezione (minimo indispensabile)
router.use((req, res, next) => {
    if (!req.session.userId) {
        return res.status(401).json({ error: "Utente non autenticato" });
    }
    next();
});

// Leggi tutti gli elementi della watchlist
router.get("/", async (req, res) => {
    const items = await prisma.watchItem.findMany({
        where: { userId: req.session.userId },
        orderBy: { createdAt: "desc" },
    });
    res.json(items);
});

// Aggiungi un elemento alla watchlist
router.post("/", async (req, res) => {
    const { title, type, rating, notes } = req.body;

    const item = await prisma.watchItem.create({
        data: {
            title,
            type,
            rating: rating ?? null,
            notes: notes ?? null,
            userId: req.session.userId!,
        },
    });

    res.json(item);
});

// Elimina un elemento
router.delete("/:id", async (req, res) => {
    const id = parseInt(req.params.id);

    await prisma.watchItem.delete({
        where: {
            id,
        },
    });

    res.json({ message: "Elemento eliminato" });
});

// Aggiorna rating e/o note di un elemento
router.patch("/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const { rating, notes } = req.body;

    const updatedItem = await prisma.watchItem.update({
        where: { id },
        data: {
            rating: rating ?? undefined,
            notes: notes ?? undefined,
        },
    });

    res.json(updatedItem);
});


export default router;
