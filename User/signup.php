<?php
// Include the database connection file
include 'db_connect.php';

// Check if the form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get form values
    $username = $_POST['username'];
    $email = $_POST['email'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $vehicleType = $_POST['vehicletype'];
    $vehicleRegNumber = $_POST['vehicle_reg_number'];
    $mobileNumber = $_POST['mobile_number'];

    // Prepare and bind the statement
    if ($stmt = $conn->prepare("INSERT INTO users (username, email, password, vehicletype, vehicle_reg_number, mobile_number) VALUES (?, ?, ?, ?, ?, ?)")) {
        $stmt->bind_param("ssssss", $username, $email, $password, $vehicleType, $vehicleRegNumber, $mobileNumber);

        // Execute the query
        if ($stmt->execute()) {
            echo "Sign-up successful!";
        } else {
            echo "Error: " . $stmt->error;
        }

        // Close the prepared statement
        $stmt->close();
    } else {
        echo "Error preparing statement: " . $conn->error;
    }

    // Close the connection after all queries are done
    $conn->close();
}
?>
