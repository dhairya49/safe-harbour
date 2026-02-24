async function handleDoctorLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const loginButton = document.querySelector('button[type="submit"]');
    const errorDiv = document.getElementById('error-message') || createErrorDiv();

    // Validate fields
    if (!email || !password) {
        showError('Please fill in all fields');
        return;
    }

    // Email format validation
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        showError('Please enter a valid email address');
        return;
    }

    try {
        // Show loading state
        loginButton.disabled = true;
        loginButton.textContent = 'Logging in...';

        const response = await fetch('/api/doctor/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();
        
        if (response.ok) {
            console.log('Login successful');
            window.location.href = '/doctordashboard.html';
        } else {
            showError(data.message || 'Login failed. Please check your credentials.');
        }
    } catch (error) {
        console.error('Login error:', error);
        showError('Network error. Please try again.');
    } finally {
        // Reset button state
        loginButton.disabled = false;
        loginButton.textContent = 'Login';
    }
}

function showError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

function createErrorDiv() {
    const errorDiv = document.createElement('div');
    errorDiv.id = 'error-message';
    errorDiv.style.color = 'red';
    errorDiv.style.marginTop = '10px';
    document.querySelector('form').appendChild(errorDiv);
    return errorDiv;
}

document.getElementById('doctorLoginForm').addEventListener('submit', handleDoctorLogin);