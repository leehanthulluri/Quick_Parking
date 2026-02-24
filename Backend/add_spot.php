<?php
include 'db_connect.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $spotNumber = $_POST['spotNumber'];
    $spotType = $_POST['spotType'];
    $status = $_POST['spotStatus'];

    $sql = "INSERT INTO parking_spots (spot_number, spot_type, status) VALUES ('$spotNumber', '$spotType', '$status')";
    if ($conn->query($sql) === TRUE) {
        echo "Spot added successfully";
    } else {
        echo "Error: " . $sql . "<br>" . $conn->error;
    }
}
?>
