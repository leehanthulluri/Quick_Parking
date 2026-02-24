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

// Create the admin table if it doesn't exist
$table = "CREATE TABLE IF NOT EXISTS admin  (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
)";

if ($conn->query($table) === TRUE) {
    echo "Table 'admin' created successfully or already exists.";
} else {
    echo "Error creating table: " . $conn->error;
}

// Create the admin table if it doesn't exist
$table = "CREATE TABLE IF NOT EXISTS user_management (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    role ENUM('Admin', 'Moderator', 'User') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($table) === TRUE) {
    echo "Table 'user_management' created successfully or already exists.";
} else {
    echo "Error creating table: " . $conn->error;
}

// Create the admin table if it doesn't exist
$table = "CREATE TABLE IF NOT EXISTS transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date DATE NOT NULL,
    transaction_id VARCHAR(50) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    status VARCHAR(20) NOT NULL
)";

if ($conn->query($table) === TRUE) {
    echo "Table 'transactions' created successfully or already exists.";
} else {
    echo "Error creating table: " . $conn->error;
}

?>
