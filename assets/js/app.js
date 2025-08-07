
const firebaseConfig = {
    apiKey: "AIzaSyAWcNOwrXfC5jAjqx1oqI60KAvFzctN80M",
    authDomain: "portfolio-621a6.firebaseapp.com",
    projectId: "portfolio-621a6",
    storageBucket: "portfolio-621a6.firebasestorage.app",
    messagingSenderId: "512000689939",
    appId: "1:512000689939:web:29a9c141131df847ccfce6",
    measurementId: "G-8VZM1DYD1L"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Cloud Firestore
const db = firebase.firestore();

// Form submission handler
document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    const statusMessage = document.getElementById('statusMessage');
    statusMessage.textContent = "Saving data...";
    statusMessage.style.color = "blue";

    try {
        // Add a new document with a generated ID
        await db.collection("contacts").add({
            name: name,
            email: email,
            subject: subject,
            message: message,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });

        statusMessage.textContent = "Data saved successfully!";
        statusMessage.style.color = "green";

        // Clear the form
        document.getElementById('contactForm').reset();
    } catch (error) {
        console.error("Error adding document: ", error);
        statusMessage.textContent = "Error saving data: " + error.message;
        statusMessage.style.color = "red";
    }
});

