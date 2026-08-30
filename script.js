// ================================
// CARECONNECT - SCRIPT.JS
// ================================


// Support Form
const supportForm = document.getElementById("supportForm");
const formMessage = document.getElementById("formMessage");

supportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    formMessage.textContent =
        `Thank you, ${name}! Your support request has been received.`;

    supportForm.reset();
});


// ================================
// FAQ ASSISTANT
// ================================

const askButton = document.getElementById("askButton");
const userQuestion = document.getElementById("userQuestion");
const chatMessages = document.getElementById("chatMessages");


function addMessage(message, type) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add(
        type === "user" ? "user-message" : "bot-message"
    );

    messageDiv.textContent = message;

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


function getFAQResponse(question) {

    const text = question.toLowerCase();


    if (
        text.includes("support") ||
        text.includes("help")
    ) {
        return "You can request healthcare support by filling out the support form above. Please provide your basic details and explain how we can help.";
    }


    if (
        text.includes("volunteer") ||
        text.includes("join")
    ) {
        return "You can choose the Volunteer option in the support form and submit your details. Our team can review your request.";
    }


    if (
        text.includes("appointment") ||
        text.includes("doctor")
    ) {
        return "For appointment-related assistance, select 'Appointment Help' in the support form and describe your requirement.";
    }


    if (
        text.includes("contact") ||
        text.includes("email")
    ) {
        return "You can contact the CareConnect support team by submitting the support form with your contact details.";
    }


    if (
        text.includes("hello") ||
        text.includes("hi")
    ) {
        return "Hello! 👋 Welcome to CareConnect. How can I help you today?";
    }


    return "I'm here to help with general CareConnect support questions. You can ask about healthcare support, volunteering, appointments, or contacting the support team.";
}


// Ask button
askButton.addEventListener("click", async function () {

    const question = userQuestion.value.trim();

    if (question === "") {
        return;
    }

    // Show user's question
    addMessage(question, "user");

    // Clear input
    userQuestion.value = "";

    // Show loading message
    addMessage("Thinking... 🤖", "bot");

    try {

        const response = await fetch("http://localhost:5000/api/faq", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: question
            })
        });

        const data = await response.json();

        // Remove loading message
        const messages = document.querySelectorAll(".bot-message");
        const lastMessage = messages[messages.length - 1];

        if (lastMessage && lastMessage.textContent === "Thinking... 🤖") {
            lastMessage.remove();
        }

        // Show backend response
        addMessage(data.answer, "bot");

    } catch (error) {

        console.error(error);

        const messages = document.querySelectorAll(".bot-message");
        const lastMessage = messages[messages.length - 1];

        if (lastMessage && lastMessage.textContent === "Thinking... 🤖") {
            lastMessage.remove();
        }

        addMessage(
            "Sorry, I'm unable to connect to the support assistant right now.",
            "bot"
        );
    }
});


// Press Enter to send
userQuestion.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        askButton.click();
    }

});


// Press Enter to Ask
userQuestion.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        askButton.click();
    }

});
// Suggested FAQ buttons
function askSuggested(question) {
    userQuestion.value = question;
    askButton.click();
}