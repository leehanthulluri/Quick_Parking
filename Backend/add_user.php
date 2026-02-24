<?php
// add_user.php

// Database connection
include 'db_connect.php';

// Get data from the POST request
$name = $_POST['name'];
$email = $_POST['email'];
$role = $_POST['role'];

// Prepare and execute the SQL query to insert a new user
$sql = "INSERT INTO users (name, email, role) VALUES (?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sss", $name, $email, $role);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "User added successfully."]);
} else {
    echo json_encode(["status" => "error", "message" => "Error adding user: " . $stmt->error]);
}

$stmt->close();
$conn->close();
?>
