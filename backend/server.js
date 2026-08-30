// =====================================
// CARECONNECT - AUTOMATED FAQ ASSISTANT
// =====================================


// ---------- Support Form ----------

const supportForm = document.getElementById("supportForm");
const formMessage = document.getElementById("formMessage");

supportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    formMessage.textContent =
        `Thank you, ${name}! Your support request has been received. Our team will review it.`;

    supportForm.reset();
});


// ---------- FAQ Assistant ----------

const askButton = document.getElementById("askButton");
const userQuestion = document.getElementById("userQuestion");
const chatMessages = document.getElementById("chatMessages");


// Add message to chat
function addMessage(message, type) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add(
        type === "user" ? "user-message" : "bot-message"
    );

    messageDiv.textContent = message;

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// Automated FAQ response system
function getFAQResponse(question) {

    const text = question.toLowerCase();


    // Greeting
    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey")
    ) {
        return "Hello! 👋 Welcome to CareConnect. I can help you with support requests, volunteering, appointments and general FAQs.";
    }


    // Healthcare support
    if (
        text.includes("support") ||
        text.includes("help") ||
        text.includes("assistance")
    ) {
        return "You can request healthcare support by filling out our support form. Please provide your basic details and explain the assistance you need.";
    }


    // Volunteer
    if (
        text.includes("volunteer") ||
        text.includes("volunteering") ||
        text.includes("join")
    ) {
        return "Interested in volunteering? 💙 Select 'Volunteer' in the support form and submit your details. Our team can review your request.";
    }


    // Appointment
    if (
        text.includes("appointment") ||
        text.includes("doctor") ||
        text.includes("visit")
    ) {
        return "For appointment-related assistance, select 'Appointment Help' in the support form and describe what you need.";
    }


    // Contact
    if (
        text.includes("contact") ||
        text.includes("email") ||
        text.includes("phone")
    ) {
        return "You can contact the CareConnect support team by submitting the support form with your contact details.";
    }


    // Form information
    if (
        text.includes("form") ||
        text.includes("register") ||
        text.includes("registration")
    ) {
        return "Our support form collects your name, email, phone number, support category and message so the team can understand your request.";
    }


    // Thank you
    if (
        text.includes("thank")
    ) {
        return "You're welcome! 😊 CareConnect is here to make support easier and more accessible.";
    }


    // Default response
    return "I'm the CareConnect FAQ Assistant. 🤖 You can ask me about healthcare support, volunteering, appointments, registration or contacting the support team.";
}


// Ask button
askButton.addEventListener("click", function () {

    const question = userQuestion.value.trim();

    if (question === "") {
        return;
    }

    // Show user's question
    addMessage(question, "user");

    // Generate automated response
    const response = getFAQResponse(question);

    // Small delay for natural chatbot experience
    setTimeout(function () {
        addMessage(response, "bot");
    }, 500);

    // Clear input
    userQuestion.value = "";
});


// Press Enter to send
userQuestion.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        askButton.click();
    }

});