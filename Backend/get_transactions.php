<?php
// get_transactions.php
include 'db_connect.php';

$sql = "SELECT date, transaction_id, amount, payment_method, status FROM transactions";
$result = $conn->query($sql);

$transactions = [];
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $transactions[] = $row;
    }
}

echo json_encode($transactions);

$conn->close();
?>
