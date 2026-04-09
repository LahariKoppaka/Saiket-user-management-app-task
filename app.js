const API_URL = 'http://localhost:3000/api/users';

let isEdit = false;
let currentId = null;

// Check login
if (localStorage.getItem('loggedIn') === 'true') {
    document.getElementById('loginSection').style.display = 'none';
    document.getElementById('appSection').style.display = 'block';
    loadUsers();
}

// Login
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    if (username === 'admin' && password === '123') {
        localStorage.setItem('loggedIn', 'true');
        document.getElementById('loginSection').style.display = 'none';
        document.getElementById('appSection').style.display = 'block';
        loadUsers();
    } else {
        alert('Invalid credentials');
    }
});

function logout() {
    localStorage.removeItem('loggedIn');
    document.getElementById('loginSection').style.display = 'block';
    document.getElementById('appSection').style.display = 'none';
}

// Fetch and Render
async function loadUsers() {
    const res = await fetch(API_URL);
    const users = await res.json();
    const grid = document.getElementById('userGrid');
    
    grid.innerHTML = users.map(user => `
        <div class="user-card">
            <div>
                <strong>${user.name}</strong>
                <div style="font-size: 0.8rem; color: #64748b">${user.email} | Age: ${user.age}</div>
            </div>
            <div>
                <button class="btn-edit" onclick="editUser(${user.id}, '${user.name}', '${user.email}', ${user.age})">Edit</button>
                <button class="btn-del" onclick="deleteUser(${user.id})">✕</button>
            </div>
        </div>
    `).join('');
}

// Add User
document.getElementById('userForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        age: document.getElementById('age').value
    };

    let url = API_URL;
    let method = 'POST';
    if (isEdit) {
        url = `${API_URL}/${currentId}`;
        method = 'PUT';
    }

    await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    e.target.reset();
    document.getElementById('userId').value = '';
    document.getElementById('submitBtn').textContent = 'Create Profile';
    isEdit = false;
    currentId = null;
    loadUsers();
});

// Delete User
async function deleteUser(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadUsers();
}

// Edit User
function editUser(id, name, email, age) {
    document.getElementById('name').value = name;
    document.getElementById('email').value = email;
    document.getElementById('age').value = age;
    document.getElementById('userId').value = id;
    document.getElementById('submitBtn').textContent = 'Update Profile';
    isEdit = true;
    currentId = id;
}

loadUsers();