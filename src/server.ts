import express from "express";
import cors from "cors";
import { get_random_song } from ".";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/rand-song", async (req, res) => {
    try {
        const song = await get_random_song();
        res.json(song);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch a random song" });
    }
});

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Running at http://localhost:${PORT}`);
});