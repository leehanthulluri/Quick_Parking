// Mock Data (Replace with actual API calls or database interactions)
let transactions = [
    { 
        date: '2023-02-20', 
        id: 'TXN001', 
        amount: 10.99, 
        paymentMethod: 'Credit Card', 
        status: 'Successful' 
    },
    { 
        date: '2023-02-19', 
        id: 'TXN002', 
        amount: 5.99, 
        paymentMethod: 'PayPal', 
        status: 'Successful' 
    },
    { 
        date: '2023-02-18', 
        id: 'TXN003', 
        amount: 7.99, 
        paymentMethod: 'Bank Transfer', 
        status: 'Pending' 
    },
    { 
        date: '2023-02-17', 
        id: 'TXN004', 
        amount: 12.99, 
        paymentMethod: 'Credit Card', 
        status: 'Successful' 
    },
    { 
        date: '2023-02-16', 
        id: 'TXN005', 
        amount: 3.99, 
        paymentMethod: 'PayPal', 
        status: 'Successful' 
    },
    // Add more transactions here...
];

// Selectors
const transactionTableBody = document.getElementById('transactionTableBody');
const filterInput = document.getElementById('filterInput');
const sortBySelect = document.getElementById('sortBySelect');

// Fetch transactions from the backend
async function fetchTransactions() {
    try {
        const response = await fetch('../get_transactions.php');
        const transactions = await response.json();
        renderTransactions(transactions);
    } catch (error) {
        console.error("Error fetching transactions:", error);
    }
}

// Function to render transactions
function renderTransactions(transactionsToRender) {
    transactionTableBody.innerHTML = '';
    transactionsToRender.forEach((transaction) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${transaction.date}</td>
            <td>${transaction.transaction_id}</td>
            <td>$${transaction.amount.toFixed(2)}</td>
            <td>${transaction.payment_method}</td>
            <td>${transaction.status}</td>
        `;
        transactionTableBody.appendChild(row);
    });
}

// Function to filter transactions
function filterTransactions(e) {
    const filterValue = e.target.value.toLowerCase();
    const filteredTransactions = transactions.filter((transaction) => {
        return (
            transaction.date.toLowerCase().includes(filterValue) ||
            transaction.transaction_id.toLowerCase().includes(filterValue) ||
            transaction.payment_method.toLowerCase().includes(filterValue) ||
            transaction.status.toLowerCase().includes(filterValue)
        );
    });
    renderTransactions(filteredTransactions);
}

// Function to sort transactions
function sortTransactions(e) {
    const sortByValue = e.target.value;
    let sortedTransactions;
    switch (sortByValue) {
        case 'date-asc':
            sortedTransactions = transactions.sort((a, b) => new Date(a.date) - new Date(b.date));
            break;
        case 'date-desc':
            sortedTransactions = transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
            break;
        case 'amount-asc':
            sortedTransactions = transactions.sort((a, b) => a.amount - b.amount);
            break;
        case 'amount-desc':
            sortedTransactions = transactions.sort((a, b) => b.amount - a.amount);
            break;
        default:
            sortedTransactions = transactions;
    }
    renderTransactions(sortedTransactions);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', fetchTransactions);
filterInput.addEventListener('input', filterTransactions);
sortBySelect.addEventListener('change', sortTransactions);
