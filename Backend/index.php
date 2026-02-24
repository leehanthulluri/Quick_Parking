<?php
session_start();
if (!isset($_SESSION['username'])) {
    header("Location: login.php"); // Redirect to login page if not logged in
    exit();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Smart Parking Admin Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <nav>
            <ul>
                <li><a href="manage-parking-spots/manage-parking-spots.html">Manage Spots</a></li>
                <li><a href="user-management/user-management.html">User Management</a></li>
                <li><a href="transaction-history/transaction-history.html">Transaction History</a></li>
                <li><a href="settings/settings.html">Settings</a></li>
                <li><a href="logout.php">Logout</a></li>
            </ul>
        </nav>
    </header>
    <main>
        <section class="dashboard-summary">
            <h2>Summary</h2>
            <div class="summary-cards">
                <div class="card">
                    <h3>Total Parking Spots</h3>
                    <p id="totalSpots">0</p>
                </div>
                <div class="card">
                    <h3>Available Spots</h3>
                    <p id="availableSpots">0</p>
                </div>
                <div class="card">
                    <h3>Occupied Spots</h3>
                    <p id="occupiedSpots">0</p>
                </div>
                <div class="card">
                    <h3>Today's Earnings</h3>
                    <p id="todayEarnings">$0</p>
                </div>
            </div>
        </section>
        <section class="recent-transactions">
            <h2>Recent Transactions</h2>
            <table id="transactionTable">
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Spot #</th>
                        <th>Entry Time</th>
                        <th>Exit Time</th>
                        <th>Amount</th>
                    </tr>
                </thead>
                <tbody id="transactionBody">
                    <!-- Dynamic Content -->
                </tbody>
            </table>
        </section>
    </main>
    <script src="script.js"></script>
</body>
</html>
