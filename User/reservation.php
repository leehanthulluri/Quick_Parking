<?php
// Include your database connection file
include 'db_connect.php';

// Check if the form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect form data
    $name = $_POST['name'];
    $preferences = $_POST['preferences'];
    $slot = $_POST['slot'];
    $time = $_POST['time'];

    // Prepare an SQL statement to insert data into the database
    $stmt = $conn->prepare("INSERT INTO reservations (name, preferences, slot, time) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $name, $preferences, $slot, $time);

    if ($stmt->execute()) {
        echo "Reservation successfully made!";
    } else {
        echo "Error: " . $stmt->error;  // This will show any MySQL errors
    }    

    // Close the statement and connection
    $stmt->close();
    $conn->close();
}
?>
