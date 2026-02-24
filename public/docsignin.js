document.getElementById('doctorSignupForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    const formData = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        password: password,
        hospital: document.getElementById('hospital').value.trim(),
        expertise: document.getElementById('expertise').value.trim(),
        phoneNumber: document.getElementById('phoneNumber').value.trim()
    };

    try {
        const response = await fetch('/api/doctor/signup', {  // Update this if your backend runs elsewhere
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (response.ok) {
            alert('Registration successful. Please complete your KYC.');
            window.location.href = '/kyc.html';
        } else {
            alert(data.message || 'Registration failed');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred during registration. Please check the console for details.');
    }
});
