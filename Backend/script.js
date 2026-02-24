const mockData = {
    totalSpots: 100,
    availableSpots: 50,
    occupiedSpots: 50,
    todayEarnings: 500.00,
    recentTransactions: [
        { user: 'John Doe', spot: 'A1', entryTime: '08:00 AM', exitTime: '06:00 PM', amount: 10.00 },
        { user: 'Jane Doe', spot: 'B2', entryTime: '09:00 AM', exitTime: '05:00 PM', amount: 8.00 },
        // Add more transactions here...
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    // Update Summary Cards
    document.getElementById('totalSpots').innerText = mockData.totalSpots;
    document.getElementById('availableSpots').innerText = mockData.availableSpots;
    document.getElementById('occupiedSpots').innerText = mockData.occupiedSpots;
    document.getElementById('todayEarnings').innerText = `$${mockData.todayEarnings.toFixed(2)}`;

    // Populate Recent Transactions Table
    const transactionBody = document.getElementById('transactionBody');
    mockData.recentTransactions.forEach(transaction => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${transaction.user}</td>
            <td>${transaction.spot}</td>
            <td>${transaction.entryTime}</td>
            <td>${transaction.exitTime}</td>
            <td>$${transaction.amount.toFixed(2)}</td>
        `;
        transactionBody.appendChild(row);
    });
});