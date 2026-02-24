document.addEventListener('DOMContentLoaded', async () => {
    console.log('Doctors page loaded');

    async function fetchDoctors() {
        try {
            const response = await fetch('/api/doctors');
            const doctors = await response.json();
            console.log('Doctors:', doctors);

            // Display data dynamically
            const table = document.querySelector('tbody');
            doctors.forEach(doctor => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${doctor.firstName}</td>
                    <td>${doctor.lastName}</td>
                    <td>${doctor.email}</td>
                    <td>${doctor.hospital}</td>
                    <td>${doctor.expertise}</td>
                    <td>${doctor.phoneNumber}</td>
                    <td>
                        <ul>
                            ${doctor.patients.map(patient => `<li>${patient.name}</li>`).join('')}
                        </ul>
                    </td>
                `;
                table.appendChild(row);
            });
        } catch (err) {
            console.error('Error fetching doctors:', err);
            console.log('Error fetching doctors:', err);

        }
    }

    fetchDoctors();
});