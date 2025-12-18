import express from "express";
import prisma from "./prisma";

const app = express();
const PORT = 3000;

app.use(express.json());

// Endpoint di test
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

// Endpoint di prova per vedere se Prisma funziona (lista utenti)
app.get("/users", async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
