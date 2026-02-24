<?php
// db_connect.php
$servername = "localhost";
$username = "root";
$password = "";

// Create connection to MySQL (without specifying a database)
$conn = new mysqli($servername, $username, $password);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Create the database if it doesn't exist
$dbname = "quick_park_db";
$sql = "CREATE DATABASE IF NOT EXISTS $dbname";
if ($conn->query($sql) === TRUE) {
    echo "Database created successfully or already exists.";
} else {
    echo "Error creating database: " . $conn->error;
}

// Select the database
$conn->select_db($dbname);

// Create the users table if it doesn't exist
$table = "CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    vehicletype VARCHAR(10),
    vehicle_reg_number VARCHAR(20),
    mobile_number VARCHAR(15)
)";

if ($conn->query($table) === TRUE) {
    echo "Table 'users' created successfully or already exists.";
} else {
    echo "Error creating table: " . $conn->error;
}
// Create the users table if it doesn't exist
$table = "CREATE TABLE reservations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    preferences VARCHAR(255) NOT NULL,
    slot VARCHAR(255) NOT NULL,
    time TIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($table) === TRUE) {
    echo "Table 'reservations' created successfully or already exists.";
} else {
    echo "Error creating table: " . $conn->error;
}

?>
