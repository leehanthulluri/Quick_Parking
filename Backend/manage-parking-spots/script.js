// Mock Data (Replace with actual API calls or database interactions)
let parkingSpots = [
    { id: 1, number: 'A1', type: 'Compact', status: 'Available' },
    { id: 2, number: 'A2', type: 'Regular', status: 'Occupied' },
    { id: 3, number: 'A3', type: 'Large', status: 'Available' },
    // Add more spots here...
];

// Selectors
const spotTableBody = document.getElementById('spotTableBody');
const addSpotBtn = document.getElementById('addSpotBtn');
const spotModal = document.getElementById('spotModal');
const spotForm = document.getElementById('spotForm');
const closeModal = document.getElementById('closeModal');

// Functions
function renderSpots() {
    spotTableBody.innerHTML = '';
    parkingSpots.forEach((spot) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${spot.number}</td>
            <td>${spot.type}</td>
            <td>${spot.status}</td>
            <td>
                <button class="edit-btn" data-id="${spot.id}">Edit</button>
                <button class="delete-btn" data-id="${spot.id}">Delete</button>
            </td>
        `;
        spotTableBody.appendChild(row);
    });
}

function openModal() {
    spotModal.style.display = 'block';
}

function closeModalFunc() {
    spotModal.style.display = 'none';
    spotForm.reset();
}

function addSpot(e) {
    e.preventDefault();
    const newSpot = {
        id: parkingSpots.length + 1,
        number: document.getElementById('spotNumber').value,
        type: document.getElementById('spotType').value,
        status: document.getElementById('spotStatus').value,
    };
    parkingSpots.push(newSpot);
    renderSpots();
    closeModalFunc();
}

function editSpot(id) {
    const spotToEdit = parkingSpots.find((spot) => spot.id === parseInt(id));
    document.getElementById('spotNumber').value = spotToEdit.number;
    document.getElementById('spotType').value = spotToEdit.type;
    document.getElementById('spotStatus').value = spotToEdit.status;
    openModal();
    // Update spot on submit
    spotForm.onsubmit = (e) => {
        e.preventDefault();
        spotToEdit.number = document.getElementById('spotNumber').value;
        spotToEdit.type = document.getElementById('spotType').value;
        spotToEdit.status = document.getElementById('spotStatus').value;
        renderSpots();
        closeModalFunc();
    };
}

function deleteSpot(id) {
    parkingSpots = parkingSpots.filter((spot) => spot.id !== parseInt(id));
    renderSpots();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', renderSpots);
addSpotBtn.addEventListener('click', openModal);
closeModal.addEventListener('click', closeModalFunc);
spotForm.addEventListener('submit', addSpot);

// Edit & Delete Buttons
spotTableBody.addEventListener('click', (e) => {
    if (e.target.classList.contains('edit-btn')) {
        editSpot(e.target.getAttribute('data-id'));
    } else if (e.target.classList.contains('delete-btn')) {
        deleteSpot(e.target.getAttribute('data-id'));
    }
});
