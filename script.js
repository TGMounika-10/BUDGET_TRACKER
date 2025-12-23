let totalAmount = document.getElementById("total");
let userAmount = document.getElementById("expenditure");
const checkAmountButton = document.getElementById("expenditure-btn");
const totalAmountButton = document.getElementById("total-btn");
const productTitle = document.getElementById("title");
const amount = document.getElementById("t-amt");
const expenditureValue = document.getElementById("exp-amt");
const balanceValue = document.getElementById("bal-amt");
const list = document.getElementById("list-c");
const warningMsg = document.getElementById("balance-warning");
const themeToggle = document.getElementById("theme-toggle");
const logoutBtn = document.getElementById("logout-btn");
const historyBtn = document.getElementById("view-history-btn");
const welcomeMsg = document.getElementById("welcome-msg");

let tempAmount = 0;
let expenseList = [];
let historyList = [];
let expenseChart = null;

// Auth Check
const currentUser = localStorage.getItem('currentUser');
if (!currentUser) {
    window.location.href = 'login.html';
}

if(welcomeMsg) {
    welcomeMsg.innerText = `Hi, ${currentUser}`;
}

// Log Out
if(logoutBtn){
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    });
}

// Go to History
if(historyBtn){
    historyBtn.addEventListener('click', () => {
        window.location.href = 'history.html';
    });
}

// Theme Toggle
const enableDarkMode = () => {
    document.body.classList.add("dark-mode");
    if(themeToggle) themeToggle.innerText = "☀️";
    localStorage.setItem("theme", "dark");
};

const disableDarkMode = () => {
    document.body.classList.remove("dark-mode");
    if(themeToggle) themeToggle.innerText = "🌙";
    localStorage.setItem("theme", "light");
};

if(themeToggle){
    themeToggle.addEventListener("click", () => {
        if (document.body.classList.contains("dark-mode")) {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
        updateChart();
    });
}

if (localStorage.getItem("theme") === "dark") {
    enableDarkMode();
}

// Helpers
const extractNumber = (element) => {
    let val = parseInt(element.innerText);
    return isNaN(val) ? 0 : val;
}

const checkBalance = (balance) => {
    if (balance < 0) {
        warningMsg.classList.remove("hidden");
        warningMsg.innerText = `⚠️ Warning: Balance is negative! You are over budget by ${Math.abs(balance)}`;
    } else {
        warningMsg.classList.add("hidden");
    }
}

const updateChart = () => {
    let currentBudget = tempAmount;
    let currentExpenses = extractNumber(expenditureValue);
    let remaining = Math.max(0, currentBudget - currentExpenses);
    
    if (currentBudget === 0 && currentExpenses === 0) {
        if(expenseChart){
            expenseChart.destroy();
            expenseChart = null;
        }
        return;
    }

    const data = {
        labels: ['Spent', 'Remaining'],
        datasets: [{
            data: [currentExpenses, remaining],
            backgroundColor: [
                '#d9534f',
                document.body.classList.contains('dark-mode') ? '#196191' : '#2c3e50'
            ],
            borderWidth: 0
        }]
    };

    if (expenseChart) {
        expenseChart.data = data;
        expenseChart.update();
    } else {
        const ctx = document.getElementById('expenseChart').getContext('2d');
        expenseChart = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { font: { size: 14 } }
                    },
                    title: {
                        display: true,
                        text: 'Budget Overview',
                        font: { size: 18 }
                    }
                }
            }
        });
    }
}

// Save Data (User Specific)
const saveData = () => {
    const userData = {
        budget: tempAmount,
        expenses: expenseList,
        history: historyList
    };
    localStorage.setItem(`data_${currentUser}`, JSON.stringify(userData));
};

const addToHistory = (type, name, amount) => {
    historyList.push({
        id: Date.now(),
        type: type, // 'ADD', 'DELETE', 'BUDGET'
        name: name,
        amount: amount,
        date: new Date().toISOString()
    });
    saveData();
};

const updateUI = () => {
    let totalExpenses = expenseList.reduce((acc, curr) => acc + parseInt(curr.amount), 0);
    let balance = tempAmount - totalExpenses;

    amount.innerHTML = `<h1>${tempAmount}</h1>`;
    expenditureValue.innerHTML = `<h1>${totalExpenses}</h1>`;
    balanceValue.innerHTML = `<h1>${balance}</h1>`;
    
    checkBalance(balance);
    updateChart();
    
    list.innerHTML = "";
    expenseList.forEach((item, index) => {
        listCreator(item.name, item.amount, index);
    });
};

// ACTIONS

totalAmountButton.addEventListener("click", () => {
    let val = totalAmount.value;
    if (val === "" || val < 0) {
        alert("Value cannot be empty or negative");
        return;
    }
    tempAmount = parseInt(val);
    totalAmount.value = "";
    
    addToHistory('BUDGET', 'Budget Updated', tempAmount);
    saveData();
    updateUI();
});

const removeExpense = (index) => {
    let removedItem = expenseList[index];
    addToHistory('DELETE', removedItem.name, removedItem.amount);
    
    expenseList.splice(index, 1);
    saveData();
    updateUI();
};

const listCreator = (expenseName, expenseValue, index) => {
    let sublistContent = document.createElement("div");
    sublistContent.classList.add("sublist-content");
    
    sublistContent.innerHTML = `
        <p class="product">${expenseName}</p>
        <p class="amount">${expenseValue}</p>
    `;
    
    let deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-btn");
    deleteButton.innerText = "🗑️"; 
    deleteButton.addEventListener("click", () => {
        removeExpense(index);
    });
    
    sublistContent.appendChild(deleteButton);
    list.appendChild(sublistContent);
};

checkAmountButton.addEventListener("click", () => {
    if (!userAmount.value || !productTitle.value) {
        alert("Please fill all fields");
        return;
    }
    
    let expenditure = parseInt(userAmount.value);
    if (expenditure <= 0) {
        alert("Expense must be positive");
        return;
    }

    expenseList.push({
        name: productTitle.value,
        amount: expenditure
    });

    addToHistory('ADD', productTitle.value, expenditure);

    productTitle.value = "";
    userAmount.value = "";
    
    saveData();
    updateUI();
});

document.getElementById("clear-all-btn").addEventListener("click", () => {
    if (expenseList.length > 0 && confirm("Are you sure you want to clear all expenses?")) {
        // Log all deletions properly? or just one bulk log?
        // Let's log one bulk event or individual?
        // Individual allows seeing what was deleted.
        expenseList.forEach(item => {
             addToHistory('DELETE', item.name, item.amount); // Keep record of what was cleared
        });

        expenseList = [];
        saveData();
        updateUI();
    }
});

// Load Data
window.onload = () => {
    const userData = JSON.parse(localStorage.getItem(`data_${currentUser}`));
    if (userData) {
        tempAmount = parseInt(userData.budget) || 0;
        expenseList = userData.expenses || [];
        historyList = userData.history || [];
    } else {
        tempAmount = 0;
        expenseList = [];
        historyList = [];
    }
    updateUI();
};
