export default function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    const { question } = req.body;

    if (!question) {
        return res.status(400).json({
            error: "Question is required"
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

    return res.status(200).json({ answer });
}