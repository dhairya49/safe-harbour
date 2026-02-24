document.getElementById('contactForm').addEventListener('submit', async function(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const submitButton = event.target.querySelector('button');
    const messageDisplay = document.getElementById('message-display');

    if (!email || !message) {
        showMessage('Please fill all fields', 'error');
        return;
    }

    try {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        const response = await fetch('/contactus', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, message })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('Message sent successfully!', 'success');
            event.target.reset();
        } else {
            showMessage(data.error || 'Failed to send message', 'error');
        }
    } catch (error) {
        showMessage('Network error occurred', 'error');
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Send Message';
    }
});

function showMessage(text, type) {
    const messageDisplay = document.getElementById('message-display');
    messageDisplay.textContent = text;
    messageDisplay.className = `message ${type}`;
    setTimeout(() => messageDisplay.textContent = '', 5000);
}