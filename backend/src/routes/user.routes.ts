import { Router } from "express";

const router = Router();

// Ritorna i dati minimi dell’utente autenticato
router.get("/me", (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({ error: "Utente non autenticato" });
    }

    res.json({ userId: req.session.userId });
});

export default router;
