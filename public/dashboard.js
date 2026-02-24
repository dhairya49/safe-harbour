let currentPatientEmail = '';

async function loadDoctorInfo() {
    try {
        const response = await fetch('/api/doctor/info', {
            method: 'GET',
            credentials: 'include' // Ensure cookies are sent with the request
        });
        if (response.ok) {
            const doctor = await response.json();
            document.getElementById('doctorInfo').innerHTML = `
                <h2>Dr. ${doctor.firstName} ${doctor.lastName}</h2>
                <p>Hospital: ${doctor.hospital}</p>
                <p>Expertise: ${doctor.expertise}</p>
                <p>Contact: ${doctor.phoneNumber}</p>
            `;
        } else {
            console.error('Failed to load doctor info');
        }
    } catch (error) {
        console.error('Error loading doctor info:', error);
    }
}
async function loadPatients() {
    console.log('Loading patients...');
    const patientsList = document.getElementById('patientsList');
    
    try {
        const response = await fetch('/api/doctor/patients', {
            method: 'GET',
            credentials: 'include' // Ensure cookies are sent with the request
        });
        if (response.ok) {
            const patients = await response.json();

            // Clear existing content
            patientsList.innerHTML = '';

            // Populate the patients list with data from the User collection
            patients.forEach(patient => {
                const patientDiv = document.createElement('div');
                patientDiv.innerHTML = `
                    <strong>${patient.firstName} ${patient.lastName}</strong> - ${patient.email} <br>
                    Age: ${patient.age} <br>
                    Medical Conditions: ${patient.medicalConditions} <br>
                    Medications: ${patient.medications} <br>
                    Allergies: ${patient.allergies} <br>
                    Emergency Contact: ${patient.emergencyContact.name} (${patient.emergencyContact.phone}) <br>
                    <button onclick="removePatient('${patient.email}')">Remove</button>
                `;
                patientsList.appendChild(patientDiv);
            });
        } else {
            console.error('Failed to load patients');
        }
    } catch (error) {
        console.error('Error loading patients:', error);
    }
}

async function fetchPatientData() {
    const email = document.getElementById('patientEmail').value;
    console.log(`Fetching patient data with email: ${email}`);

    try {
        const response = await fetch(`/api/patient/data?email=${email}`, {
            method: 'GET',
            credentials: 'include' // Ensure cookies are sent with the request
        });
        if (response.ok) {
            const patient = await response.json();
            console.log(`Patient data retrieved: ${patient.firstName} ${patient.lastName}`);
            displayPatientData(patient);
            currentPatientEmail = email; // Set the current patient email for report submission
            document.getElementById('patientForm').classList.remove('hidden'); // Show the report form
        } else {
            console.error('Patient not found');
            alert('Patient not found');
        }
    } catch (error) {
        console.error('Error fetching patient data:', error);
        alert('Error fetching patient data');
    }
}

function displayPatientData(patient) {
    const patientDataDiv = document.getElementById('patientData');
    patientDataDiv.innerHTML = `
        <strong>${patient.firstName} ${patient.lastName}</strong> - ${patient.email} <br>
        Age: ${patient.age} <br>
        Medical Conditions: ${patient.medicalConditions} <br>
        Medications: ${patient.medications} <br>
        Allergies: ${patient.allergies} <br>
        Emergency Contact: ${patient.emergencyContact.name} (${patient.emergencyContact.phone}) <br>
    `;
}
async function submitPatientReport() {
    const diagnosis = document.getElementById('diagnosis').value;
    const medicines = document.getElementById('medicines').value;
    
    try {
        const response = await fetch('/api/doctor/patient/report', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include', // Ensure cookies are sent with the request
            body: JSON.stringify({
                patientEmail: currentPatientEmail,
                diagnosis,
                medicines
            })
        });
        
        if (response.ok) {
            alert('Report submitted successfully');
            document.getElementById('patientForm').classList.add('hidden');
            document.getElementById('diagnosis').value = '';
            document.getElementById('medicines').value = '';
            currentPatientEmail = '';
            loadPatients();
        } else {
            alert('Error submitting report');
        }
    } catch (error) {
        alert('Error submitting report');
    }
}
async function loadAppointments() {
    try {
        const response = await fetch('/api/doctor/appointments', {
            method: 'GET',
            credentials: 'include'
        });

        if (response.ok) {
            const appointments = await response.json();
            const appointmentsDiv = document.getElementById('appointmentsList');
            appointmentsDiv.innerHTML = '';

            if (appointments.length === 0) {
                appointmentsDiv.innerHTML = '<p>No upcoming appointments.</p>';
                return;
            }

            appointments.forEach(appointment => {
                const appointmentDiv = document.createElement('div');
                appointmentDiv.classList.add('appointment-card'); // Optional for styling
                appointmentDiv.innerHTML = `
                    <strong>Patient: ${appointment.patientName}</strong> <br>
                    Email: ${appointment.patientEmail} <br>
                    Date: ${appointment.date} <br>
                    Time: ${appointment.time} <br>
                    Reference: ${appointment.reference} <br>
                    <hr>
                `;
                appointmentsDiv.appendChild(appointmentDiv);
            });
        } else {
            console.error('Failed to load appointments');
        }
    } catch (error) {
        console.error('Error loading appointments:', error);
    }
}


async function removePatient(email) {
    try {
        const response = await fetch('/api/doctor/patient/remove', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ email })
        });
        
        if (response.ok) {
            console.log('Patient removed:', email);
            loadPatients(); // Refresh patient list
        } else {
            console.error('Failed to remove patient');
            alert('Failed to remove patient');
        }
    } catch (error) {
        console.error('Error removing patient:', error);
        alert('Error removing patient');
    }
}

async function editReport(reportId, patientEmail) {
    const diagnosis = prompt('Enter new diagnosis:');
    const medicines = prompt('Enter new medicines:');
    
    if (diagnosis && medicines) {
        try {
            const response = await fetch(`/api/doctor/patient/report/${reportId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include', // Ensure cookies are sent with the request
                body: JSON.stringify({
                    patientEmail,
                    diagnosis,
                    medicines
                })
            });
            
            if (response.ok) {
                alert('Report updated successfully');
                loadPatients();
            } else {
                alert('Error updating report');
            }
        } catch (error) {
            alert('Error updating report');
        }
    }
}

async function checkAuth() {
    try {
        const response = await fetch('/api/doctor/info', {
            credentials: 'include'
        });
        
        if (!response.ok) {
            console.log('Not authenticated, redirecting to login');
            window.location.href = '/doclogin.html';
            return false;
        }
        return true;
    } catch (error) {
        console.error('Auth check failed:', error);
        window.location.href = '/doclogin.html';
        return false;
    }
}



document.addEventListener('DOMContentLoaded', async function() {
    if (await checkAuth()) {
        loadDoctorInfo();
        loadPatients();
        loadAppointments(); // Ensure appointments load
    }
});

document.querySelector('.logout-btn').addEventListener('click', async () => {
    try {
        const response = await fetch('/doctor/logout', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            window.location.href = '/doclogin.html';
        } else {
            throw new Error('Logout failed');
        }
    } catch (error) {
        console.error('Logout error:', error);
        alert('Error logging out. Please try again.');
    }
});
