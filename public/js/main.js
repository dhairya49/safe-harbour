let token = localStorage.getItem('token');
const API_URL = 'http://localhost:3000/api';
let editModal;

document.addEventListener('DOMContentLoaded', () => {
    editModal = new bootstrap.Modal(document.getElementById('editUserModal'));
    
    if (token) {
        showDashboard();
        fetchUsers();
    }

    // Event Listeners
    document.getElementById('login').addEventListener('submit', handleLogin);
    document.getElementById('logout').addEventListener('click', handleLogout);
    document.getElementById('saveUserChanges').addEventListener('click', handleUserUpdate);
});

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();
        
        if (!response.ok) throw new Error(data.message);
        
        if (!data.isAdmin) {
            alert('Only admin users can access the dashboard');
            return;
        }

        token = data.token;
        localStorage.setItem('token', token);
        showDashboard();
        fetchUsers();
    } catch (error) {
        alert(error.message || 'Login failed');
    }
}

function handleLogout() {
    localStorage.removeItem('token');
    token = null;
    showLoginForm();
}

async function fetchUsers() {
    try {
        const response = await fetch(`${API_URL}/users`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            if (response.status === 401) {
                handleLogout();
                return;
            }
            throw new Error('Failed to fetch users');
        }

        const users = await response.json();
        displayUsers(users);
    } catch (error) {
        alert(error.message);
    }
}

function displayUsers(users) {
    const tbody = document.getElementById('usersList');
    tbody.innerHTML = '';

    users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.name || 'N/A'}</td>
            <td>${user.email}</td>
            <td>${new Date(user.createdAt).toLocaleDateString()}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="showEditModal('${user._id}', '${user.name || ''}', '${user.email}')">
                    Edit
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteUser('${user._id}')">
                    Delete
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function showEditModal(userId, name, email) {
    document.getElementById('editUserId').value = userId;
    document.getElementById('editName').value = name;
    document.getElementById('editEmail').value = email;
    editModal.show();
}

async function handleUserUpdate() {
    const userId = document.getElementById('editUserId').value;
    const name = document.getElementById('editName').value;
    const email = document.getElementById('editEmail').value;

    try {
        const response = await fetch(`${API_URL}/users/${userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ name, email })
        });

        if (!response.ok) throw new Error('Failed to update user');

        editModal.hide();
        fetchUsers();
    } catch (error) {
        alert(error.message);
    }
}

async function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
        const response = await fetch(`${API_URL}/users/${userId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) throw new Error('Failed to delete user');

        fetchUsers();
    } catch (error) {
        alert(error.message);
    }
}

function showDashboard() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
}

function showLoginForm() {
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('dashboard').classList.add('hidden');
}