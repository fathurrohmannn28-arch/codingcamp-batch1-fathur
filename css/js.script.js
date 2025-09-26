// Step 12: Please only put only 1 javascript file for the entirety of the project

// --- Function 1: Handle Welcome Message (Step 4) ---
function displayWelcomeMessage() {
    // A simple way to get a user's name, often done through a prompt or a form submission
    // For this demonstration, we'll use a prompt on initial load.
    let userName = prompt("Please enter your name for the welcome message:");

    // Use a default name if the user cancels or doesn't enter anything
    if (userName === null || userName.trim() === "") {
        userName = "Harfi"; // Use the name from the mockup
    }

    const welcomeElement = document.getElementById('welcome-message');
    if (welcomeElement) {
        // Set the text, matching the mockup's style: "Hi Harfi, Welcome To Website"
        welcomeElement.textContent = `Hi ${userName}, Welcome To Website`;
    }
}

// --- Function 2: Handle Message Us Form (Step 5) ---
function handleFormSubmission() {
    const form = document.getElementById('message-form');

    // 1. Display Current Date
    const currentDateElement = document.getElementById('current-date');
    if (currentDateElement) {
        const now = new Date();
        // Format: Fri Jun 17 2022 11:07:20 GMT+0700 (Example from mockup)
        currentDateElement.textContent = now.toDateString() + " " + now.toLocaleTimeString();
    }

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Stop the default form submission (page reload)

        // Get values from form inputs
        const name = document.getElementById('name').value;
        const birthDate = document.getElementById('birth-date').value;
        const message = document.getElementById('message').value;

        // Get selected gender
        let gender = '';
        const genderRadios = document.getElementsByName('gender');
        for (const radio of genderRadios) {
            if (radio.checked) {
                gender = radio.value;
                break;
            }
        }

        // 2. Validate Form (Basic check that values are not empty)
        if (!name || !birthDate || !gender || !message) {
            alert('Please fill out all fields in the Message Us form.');
            return; // Stop the process if validation fails
        }

        // 3. Show values on the HTML
        document.getElementById('out-name').textContent = name;
        document.getElementById('out-birth-date').textContent = birthDate;
        document.getElementById('out-gender').textContent = gender;
        document.getElementById('out-message').textContent = message;

        // Optional: Provide feedback to the user
        alert('Message submitted successfully! Check the Submission Result section.');
    });
}

// Run the functions when the page is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    displayWelcomeMessage();
    handleFormSubmission();
});