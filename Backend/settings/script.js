// Mock Data (Replace with actual API calls or database interactions)
let userData = {
    username: 'johnDoe',
    email: 'john@example.com',
};

let passwordData = {
    currentPassword: 'password123',
    newPassword: '',
    confirmNewPassword: '',
};

let preferenceData = {
    theme: 'light',
    language: 'english',
};

// Selectors
const accountForm = document.getElementById('accountForm');
const passwordForm = document.getElementById('passwordForm');
const preferenceForm = document.getElementById('preferenceForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const currentPasswordInput = document.getElementById('currentPassword');
const newPasswordInput = document.getElementById('newPassword');
const confirmNewPasswordInput = document.getElementById('confirmNewPassword');
const themeSelect = document.getElementById('theme');
const languageSelect = document.getElementById('language');

// Functions
function updateAccountInfo(e) {
    e.preventDefault();
    userData.username = usernameInput.value;
    userData.email = emailInput.value;
    console.log('Account Information Updated:', userData);
    alert('Account Information Updated Successfully!');
}

function changePassword(e) {
    e.preventDefault();
    if (currentPasswordInput.value === passwordData.currentPassword) {
        if (newPasswordInput.value === confirmNewPasswordInput.value) {
            passwordData.newPassword = newPasswordInput.value;
            passwordData.confirmNewPassword = confirmNewPasswordInput.value;
            console.log('Password Changed Successfully:', passwordData);
            alert('Password Changed Successfully!');
        } else {
            console.log('Error: New Password and Confirm New Password do not match.');
            alert('Error: New Password and Confirm New Password do not match.');
        }
    } else {
        console.log('Error: Current Password is incorrect.');
        alert('Error: Current Password is incorrect.');
    }
}

function savePreferences(e) {
    e.preventDefault();
    preferenceData.theme = themeSelect.value;
    preferenceData.language = languageSelect.value;
    console.log('Preferences Saved:', preferenceData);
    alert('Preferences Saved Successfully!');
    // Update theme and language based on user preferences
    if (preferenceData.theme === 'dark') {
        document.body.style.backgroundColor = '#333';
    } else {
        document.body.style.backgroundColor = '#f4f4f4';
    }
}

// Event Listeners
accountForm.addEventListener('submit', updateAccountInfo);
passwordForm.addEventListener('submit', changePassword);
preferenceForm.addEventListener('submit', savePreferences);

// Initialize Form Fields with Mock Data
usernameInput.value = userData.username;
emailInput.value = userData.email;
themeSelect.value = preferenceData.theme;
languageSelect.value = preferenceData.language;
