let currentDoctor = null;

async function loadPatients() {
    try {
        const response = await fetch('/api/doctors/patients', {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        const patients = await response.json();
        displayPatients(patients);
    } catch (error) {
        console.error('Error loading patients:', error);
    }
}

function displayPatients(patients) {
    const container = document.getElementById('patientList');
    container.innerHTML = patients.map(patient => `
        <div class="bg-white p-4 rounded-lg shadow">
            <h3 class="font-bold">${patient.name}</h3>
            <div class="mt-2">
                <h4 class="font-semibold">Medical Report</h4>
                <div id="report-${patient._id}">
                    ${patient.reports.map(report => `
                        <div class="mt-2 p-2 border rounded ${report.doctorId === currentDoctor ? 'bg-blue-50' : ''}">
                            <p><strong>Disease:</strong> ${report.disease}</p>
                            <p><strong>Medicines:</strong> ${report.medicines}</p>
                            ${report.doctorId === currentDoctor ? `
                                <button onclick="editReport('${patient._id}', '${report._id}')" 
                                    class="mt-2 bg-blue-500 text-white px-2 py-1 rounded text-sm">
                                    Edit
                                </button>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>
                <button onclick="addReport('${patient._id}')" 
                    class="mt-2 bg-green-500 text-white px-3 py-1 rounded">
                    Add Report
                </button>
            </div>
        </div>
    `).join('');
}

async function addReport(patientId) {
    const disease = prompt('Enter disease:');
    const medicines = prompt('Enter prescribed medicines:');
    
    if (!disease || !medicines) return;

    try {
        await fetch(`/api/doctors/patients/${patientId}/reports`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ disease, medicines })
        });
        loadPatients();
    } catch (error) {
        alert('Failed to add report');
    }
}

async function editReport(patientId, reportId) {
    const disease = prompt('Update disease:');
    const medicines = prompt('Update prescribed medicines:');
    
    if (!disease || !medicines) return;

    try {
        await fetch(`/api/doctors/patients/${patientId}/reports/${reportId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ disease, medicines })
        });
        loadPatients();
    } catch (error) {
        alert('Failed to update report');
    }
}

function logout() {
    localStorage.removeItem('token');
    window.location.href = '/doclogin.html';
}

// Load doctor info and patients on page load
async function initialize() {
    try {
        const response = await fetch('/api/doctors/profile', {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        const data = await response.json();
        currentDoctor = data._id;
        loadPatients();
    } catch (error) {
        window.location.href = '/doclogin.html';
    }
}

initialize();