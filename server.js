const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "feedback.json");

app.use(express.json());
app.use(express.static(__dirname));

function readFeedback() {
    if (!fs.existsSync(DATA_FILE)) return [];
    try {
        return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    } catch {
        return [];
    }
}

// GET /api/feedback — отримати всі відгуки
app.get("/api/feedback", (req, res) => {
    res.json(readFeedback());
});

// POST /api/feedback — додати відгук (Варіант 18: обов'язкове поле rating 1–5)
app.post("/api/feedback", (req, res) => {
    const { name, email, phone, message, rating } = req.body;
    const numericRating = Number(rating);

    if (!name || !email || !message) {
        return res.status(400).json({
            error: "Поля name, email та message є обов'язковими."
        });
    }

    if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
        return res.status(400).json({
            error: "Поле rating має бути цілим числом від 1 до 5."
        });
    }

    const feedbackList = readFeedback();
    const newEntry = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        phone: phone ? phone.trim() : "",
        message: message.trim(),
        rating: numericRating,
        createdAt: new Date().toISOString()
    };

    feedbackList.push(newEntry);
    fs.writeFileSync(DATA_FILE, JSON.stringify(feedbackList, null, 2), "utf8");

    res.status(201).json({
        message: "Відгук успішно збережено!",
        data: newEntry
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Сервер запущено: http://localhost:${PORT}`);
});
