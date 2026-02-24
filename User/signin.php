<?php
// Start the session (if needed to track the user's session)
session_start();

// Include your database connection file
include 'db_connect.php';

// Check if the form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect and sanitize form data
    $usernameOrEmail = $_POST['username_or_email'];
    $password = $_POST['password'];

    // Prepare the SQL query to check the user credentials
    $stmt = $conn->prepare("SELECT * FROM users WHERE username = ? OR email = ?");
    $stmt->bind_param("ss", $usernameOrEmail, $usernameOrEmail);
    $stmt->execute();
    $result = $stmt->get_result();

    // Check if a user exists with the provided username/email
    if ($result->num_rows > 0) {
        // Fetch the user record
        $user = $result->fetch_assoc();
        
        // Verify the password using password_verify (if password is hashed)
        if (password_verify($password, $user['password'])) {
            // If the credentials are valid, set session variables (optional)
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];
            
            // Redirect to dashboard
            header("Location: dashboard.html");
            exit(); // Stop further script execution
        } else {
            // Password is incorrect
            echo "Invalid password. Please try again.";
        }
    } else {
        // No user found with that username/email
        echo "No user found with that username or email. Please try again.";
    }

    // Close the database connection
    $stmt->close();
    $conn->close();
}
?>
