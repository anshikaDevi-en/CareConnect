const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Health check
app.get("/", (req, res) => {
    res.json({
        message: "CareConnect backend is running successfully!"
    });
});

// FAQ API
app.post("/api/faq", async (req, res) => {

    try {
        const { question } = req.body;

        if (!question) {
            return res.status(400).json({
                error: "Question is required."
            });
        }

        const text = question.toLowerCase();

        let answer;

        if (
            text.includes("hello") ||
            text.includes("hi") ||
            text.includes("hey")
        ) {
            answer =
                "Hello! 👋 Welcome to CareConnect. I can help you with support requests, volunteering, appointments and general FAQs.";
        }

        else if (
            text.includes("support") ||
            text.includes("help") ||
            text.includes("assistance")
        ) {
            answer =
                "You can request healthcare support by filling out our support form and explaining the assistance you need.";
        }

        else if (
            text.includes("volunteer") ||
            text.includes("volunteering") ||
            text.includes("join")
        ) {
            answer =
                "Interested in volunteering? 💙 Select Volunteer in the support form and submit your details.";
        }

        else if (
            text.includes("appointment") ||
            text.includes("doctor") ||
            text.includes("visit")
        ) {
            answer =
                "For appointment-related assistance, select Appointment Help in the support form and describe what you need.";
        }

        else if (
            text.includes("contact") ||
            text.includes("email") ||
            text.includes("phone")
        ) {
            answer =
                "You can contact the CareConnect support team by submitting the support form with your contact details.";
        }

        else {
            answer =
                "I'm the CareConnect FAQ Assistant. 🤖 You can ask me about healthcare support, volunteering, appointments, registration or contacting the support team.";
        }

        res.json({ answer });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Something went wrong."
        });
    }
});

app.listen(PORT, () => {
    console.log(`CareConnect backend running on port ${PORT}`);
});