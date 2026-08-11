// =========================
// Get HTML Elements
// =========================

const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");

const amountInput = document.getElementById("amount");

const typeInput = document.getElementById("type");

const categoryInput = document.getElementById("category");

const dateInput = document.getElementById("date");

const transactionList = document.getElementById("transactionList");

const balanceDisplay = document.getElementById("balance");

const totalIncomeDisplay = document.getElementById("totalIncome");

const totalExpenseDisplay = document.getElementById("totalExpense");

const searchTransaction =
    document.getElementById("searchTransaction");

    const allTransactionsBtn =
    document.getElementById("allTransactionsBtn");

const incomeFilterBtn =
    document.getElementById("incomeFilterBtn");

const expenseFilterBtn =
    document.getElementById("expenseFilterBtn");


// =========================
// Transactions Storage
// =========================

let transactions = [];


// =========================
// Add Transaction
// =========================

transactionForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();

    const amount = amountInput.value;

    const type = typeInput.value;

    const category = categoryInput.value;

    const date = dateInput.value;


    // Check description
    if (description === "") {

        alert("Please enter a description!");

        return;

    }


    // Check amount
    if (amount === "" || Number(amount) <= 0) {

        alert("Please enter a valid amount!");

        return;

    }


    // Check date
    if (date === "") {

        alert("Please select a date!");

        return;

    }


    // Create transaction
    createTransaction(
        description,
        amount,
        type,
        category,
        date
    );


    // Clear form
    transactionForm.reset();

});


// =========================
// Create Transaction
// =========================

function createTransaction(
    description,
    amount,
    type,
    category,
    date,
    isLoaded = false
) {

    const li = document.createElement("li");


    // Store data inside the list item
    li.dataset.type = type;

    li.dataset.amount = amount;


    // Transaction HTML
    li.innerHTML = `

        <div class="transaction-info">

            <strong class="transaction-title">
                ${description}
            </strong>

            <span class="transaction-category">
                ${category}
            </span>

            <span class="transaction-date">
                ${date}
            </span>

        </div>


        <div class="transaction-right">

            <strong class="transaction-amount">
                ${type === "income" ? "+" : "-"}₹${amount}
            </strong>

            <span class="transaction-type ${type}">
                ${type}
            </span>

            <button class="edit-btn">
               Edit
            </button>

            <button class="delete-btn">
              Delete
            </button>

        </div>

    `;

    // =========================
// Edit Transaction
// =========================

const editButton = li.querySelector(".edit-btn");

editButton.addEventListener("click", function () {

    const newDescription = prompt(
        "Edit description:",
        description
    );

    if (
        newDescription === null ||
        newDescription.trim() === ""
    ) {
        return;
    }

    const newAmount = prompt(
        "Edit amount:",
        amount
    );

    if (
        newAmount === null ||
        Number(newAmount) <= 0
    ) {
        return;
    }


    const newDescriptionValue =
        newDescription.trim();

    const newAmountValue =
        Number(newAmount);


    // Update stored transaction
    const transactionIndex = Array.from(
        transactionList.children
    ).indexOf(li);


    transactions[transactionIndex].description =
        newDescriptionValue;

    transactions[transactionIndex].amount =
        newAmountValue;


    // Update screen
    const title =
        li.querySelector(".transaction-title");

    title.textContent =
        newDescriptionValue;


    const amountDisplay =
        li.querySelector(".transaction-amount");

    amountDisplay.textContent =
        `${type === "income" ? "+" : "-"}₹${newAmountValue}`;


    // Save changes
    saveTransactions();

    // Update summary
    updateSummary();

});

    // =========================
    // Delete Transaction
    // =========================

    const deleteButton = li.querySelector(".delete-btn");

deleteButton.addEventListener("click", function () {

    const transactionIndex = Array.from(
        transactionList.children
    ).indexOf(li);


    // Remove from array
    transactions.splice(transactionIndex, 1);


    // Remove from screen
    li.remove();


    // Save updated array
    saveTransactions();


    // Update summary
    updateSummary();

});


    // =========================
    // Add Transaction to Screen
    // =========================

    transactionList.appendChild(li);


    // =========================
    // Save New Transaction
    // =========================

    if (!isLoaded) {

        transactions.push({

            description: description,

            amount: Number(amount),

            type: type,

            category: category,

            date: date

        });

        saveTransactions();

    }


    // Update summary
    updateSummary();

}


// =========================
// Update Summary
// =========================

function updateSummary() {

    const transactionItems =
        transactionList.querySelectorAll("li");


    let totalIncome = 0;

    let totalExpense = 0;


    transactionItems.forEach(function (transaction) {

        const type = transaction.dataset.type;

        const amount =
            Number(transaction.dataset.amount);


        if (type === "income") {

            totalIncome += amount;

        }


        else if (type === "expense") {

            totalExpense += amount;

        }

    });


    const balance = totalIncome - totalExpense;


    totalIncomeDisplay.textContent =
        `₹${totalIncome}`;

    totalExpenseDisplay.textContent =
        `₹${totalExpense}`;

    balanceDisplay.textContent =
        `₹${balance}`;

}


// =========================
// Save Transactions
// =========================

function saveTransactions() {

    localStorage.setItem(
        "expenseTransactions",
        JSON.stringify(transactions)
    );

}


// =========================
// Load Transactions
// =========================

const savedTransactions =
    localStorage.getItem("expenseTransactions");


if (savedTransactions) {

    transactions = JSON.parse(savedTransactions);


    transactions.forEach(function (transaction) {

        createTransaction(

            transaction.description,

            transaction.amount,

            transaction.type,

            transaction.category,

            transaction.date,

            true

        );

    });


    updateSummary();

}

// =========================
// Search + Filter Transactions
// =========================

let currentFilter = "all";


// =========================
// Apply Search + Filter
// =========================

function applyFilters() {

    const searchText =
        searchTransaction.value.toLowerCase().trim();

    const transactionItems =
        transactionList.querySelectorAll("li");


    transactionItems.forEach(function (transaction) {

        const description =
            transaction
                .querySelector(".transaction-title")
                .textContent
                .toLowerCase();


        const category =
            transaction
                .querySelector(".transaction-category")
                .textContent
                .toLowerCase();


        const type =
            transaction.dataset.type;


        // Search condition
        const matchesSearch =
            description.includes(searchText) ||
            category.includes(searchText);


        // Filter condition
        const matchesFilter =
            currentFilter === "all" ||
            type === currentFilter;


        // Final decision
        if (matchesSearch && matchesFilter) {

            transaction.style.display = "";

        } else {

            transaction.style.display = "none";

        }

    });

}


// =========================
// Search
// =========================

searchTransaction.addEventListener(
    "input",
    function () {

        applyFilters();

    }
);


// =========================
// All Button
// =========================

allTransactionsBtn.addEventListener(
    "click",
    function () {

        currentFilter = "all";

        applyFilters();

    }
);


// =========================
// Income Button
// =========================

incomeFilterBtn.addEventListener(
    "click",
    function () {

        currentFilter = "income";

        applyFilters();

    }
);


// =========================
// Expense Button
// =========================

expenseFilterBtn.addEventListener(
    "click",
    function () {

        currentFilter = "expense";

        applyFilters();

    }
);