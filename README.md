# 💰 Budget Tracker App

A simple, professional, and smart budget tracking application to help you manage your finances effortlessly. Track your expenses, set budgets, and visualize your spending habits with dynamic charts.

## 🚀 Features

- **Set Budget**: Define your total budget for the period.
- **Track Expenses**: Add individual expenses with titles and costs.
- **Real-time Calculation**: Automatically updates Total Budget, Total Expenses, and Remaining Balance.
- **Visual Dashboard**: Interactive **Doughnut Chart** (powered by Chart.js) to visualize Spent vs. Remaining budget.
- **Expense List**: View a detailed list of all your expenses.
- **Manage Items**: Delete specific expenses to correct mistakes or update your list; the balance and chart update automatically.
- **Responsive Design**: Works seamlessly on desktops, tablets, and mobile devices.
- **Professional UI**: Clean, modern interface with a dark blue and gold theme.

## 🛠️ Technologies Used

- **HTML5**: Structure and layout.
- **CSS3**: Custom styling, responsiveness, and glassmorphism effects.
- **JavaScript (ES6+)**: Logic for budget calculations, DOM manipulation, and state management.
- **Chart.js**: External library for rendering the interactive budget chart.

## 📂 Project Structure

```
Budget App/
│
├── index.html      # Main HTML file
├── style.css       # Stylesheet for the application
├── script.js       # Application logic and chart configuration
├── img/            # Directory for images (icons, backgrounds)
└── README.md       # Project documentation
```

## ⚙️ How to Run

1.  **Clone or Download** this repository to your local machine.
2.  Ensure you have an internet connection (required for loading `Chart.js` via CDN).
3.  Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari).

## 📖 Usage Guide

1.  **Set Your Budget**:

    - Enter your total available amount in the "Budget" input field.
    - Click **"Set Budget"**.
    - The "Total Budget" and "Total Balance" displays will update, and the chart will initialize.

2.  **Add an Expense**:

    - Enter the name of the product/service in "Enter Title of Product".
    - Enter the cost in "Enter Cost of Product".
    - Click **"Check Amount"**.
    - The expense is added to the list, subtracted from your balance, and the chart updates to show the new spending ratio.

3.  **Delete an Expense**:
    - Click the **Trash Icon (🗑️)** next to any item in the "Expense List".
    - The item is removed, the cost is added back to your balance, and the chart re-adjusts.

## 🎨 Customization

You can easily modify the theme by editing the `:root` variables in `style.css`:

```css
:root {
  --primary-color: #003366; /* Change main color */
  --accent-color: #ffcc00; /* Change highlight color */
}
```

## 📄 License

This project is open-source and available for personal and educational use.

---

_Track your budget, transform your future!_ 💸
