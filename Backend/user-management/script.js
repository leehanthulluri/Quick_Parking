// Mock Data (Replace with actual API calls or database interactions)
let users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Doe', email: 'jane@example.com', role: 'Moderator' },
    { id: 3, name: 'Bob Smith', email: 'bob@example.com', role: 'User' },
    // Add more users here...
];

// Selectors
const userTableBody = document.getElementById('userTableBody');
const addUserBtn = document.getElementById('addUserBtn');
const userModal = document.getElementById('userModal');
const userForm = document.getElementById('userForm');
const closeModal = document.getElementById('closeModal');

// Functions
function renderUsers() {
    userTableBody.innerHTML = '';
    users.forEach((user) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
            <td>
                <button class="edit-btn" data-id="${user.id}">Edit</button>
                <button class="delete-btn" data-id="${user.id}">Delete</button>
            </td>
        `;
        userTableBody.appendChild(row);
    });
}

function openModal() {
    userModal.style.display = 'block';
}

function closeModalFunc() {
    userModal.style.display = 'none';
    userForm.reset();
}

function addUser(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const role = document.getElementById('userRole').value;

    // Send data to backend using fetch
    fetch('../add_user.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&role=${encodeURIComponent(role)}`,
    })
    .then((response) => response.json())
    .then((data) => {
        if (data.status === "success") {
            // Add the new user to the UI list
            const newUser = {
                id: users.length + 1, // Temporary ID
                name: name,
                email: email,
                role: role,
            };
            users.push(newUser);
            renderUsers();
            closeModalFunc();
        } else {
            alert(data.message);
        }
    })
    .catch((error) => console.error('Error:', error));
}

function editUser(id) {
    const userToEdit = users.find((user) => user.id === parseInt(id));
    document.getElementById('userName').value = userToEdit.name;
    document.getElementById('userEmail').value = userToEdit.email;
    document.getElementById('userRole').value = userToEdit.role;
    openModal();
    // Update user on submit
    userForm.onsubmit = (e) => {
        e.preventDefault();
        userToEdit.name = document.getElementById('userName').value;
        userToEdit.email = document.getElementById('userEmail').value;
        userToEdit.role = document.getElementById('userRole').value;
        renderUsers();
        closeModalFunc();
    };
}

function deleteUser(id) {
    users = users.filter((user) => user.id !== parseInt(id));
    renderUsers();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', renderUsers);
addUserBtn.addEventListener('click', openModal);
closeModal.addEventListener('click', closeModalFunc);
userForm.addEventListener('submit', addUser);

// Edit & Delete Buttons
userTableBody.addEventListener('click', (e) => {
    if (e.target.classList.contains('edit-btn')) {
        editUser(e.target.getAttribute('data-id'));
    } else if (e.target.classList.contains('delete-btn')) {
        deleteUser(e.target.getAttribute('data-id'));
    }
});
