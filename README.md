# 💰 Expense Tracker Web Application

A beautiful, feature-rich expense tracker that helps you manage your finances with ease. Track income and expenses, visualize your spending patterns, and maintain complete control over your financial data.

![Expense Tracker](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

### Core Features (Mandatory)
- ✅ **Add Transactions** - Record income and expenses with detailed information
  - Amount validation (must be > 0)
  - Type selection (Income/Expense)
  - Category selection (Food, Transport, Bills, etc.)
  - Date picker
  - Description field
  
- ✅ **Transaction List** - View all your transactions at a glance
  - Color-coded display (green for income, red for expense)
  - Edit functionality
  - Delete functionality
  - Smooth animations
  
- ✅ **Balance Summary** - Real-time financial overview
  - Total Income
  - Total Expenses
  - Current Balance (Income - Expense)
  
- ✅ **Data Persistence** - All data persists using LocalStorage
  - Automatic saving
  - Data survives page reloads

### Bonus Features (Implemented)
- ✅ **Edit Transactions** - Modify existing entries
- ✅ **Time Filters** - View transactions by period
  - All Time
  - This Week
  - This Month
  
- ✅ **Visual Reports** - Beautiful charts powered by Chart.js
  - Expense Distribution (Doughnut Chart)
  - Income vs Expenses (Bar Chart)
  
- ✅ **Dark Mode** - Eye-friendly theme toggle
- ✅ **Export to CSV** - Download your transaction history
- ✅ **Responsive Design** - Perfect on mobile and desktop
- ✅ **Input Validation** - No empty fields, amount must be positive
- ✅ **Smooth Animations** - Premium user experience

## 🎨 Design Highlights

- **Modern Aesthetics** - Vibrant gradients and smooth transitions
- **Glassmorphism Effects** - Contemporary design patterns
- **Micro-interactions** - Hover effects and animations
- **Premium Typography** - Inter font family
- **Color-coded Categories** - Easy visual identification with emojis
- **Responsive Layout** - Mobile-first approach

## 🛠️ Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid & Flexbox
- **Vanilla JavaScript** - No frameworks, pure JS
- **LocalStorage API** - Client-side data persistence
- **Chart.js** - Data visualization library

## 📁 Project Structure

```
tracker_app/
├── index.html      # Main HTML structure
├── styles.css      # Complete styling with dark mode
├── app.js          # Application logic and functionality
└── README.md       # Documentation
```

## 🚀 Getting Started

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start tracking your expenses!

No build process or dependencies required - just open and use!

### Usage

1. **Add a Transaction**
   - Fill in the description (e.g., "Grocery shopping")
   - Enter the amount
   - Select type (Income or Expense)
   - Choose a category
   - Pick a date
   - Click "Add Transaction"

2. **View Your Balance**
   - See your total income, expenses, and current balance at the top
   - Watch the numbers update in real-time

3. **Filter Transactions**
   - Use the filter dropdown to view:
     - All transactions
     - This week's transactions
     - This month's transactions

4. **Edit a Transaction**
   - Click the edit icon on any transaction
   - Modify the details
   - Click "Update Transaction"

5. **Delete a Transaction**
   - Click the delete icon
   - Confirm the deletion

6. **Export Data**
   - Click "Export CSV" to download your transaction history
   - Open in Excel or any spreadsheet application

7. **Toggle Dark Mode**
   - Click the theme toggle button in the header
   - Your preference is saved automatically

## 📊 Categories

The app includes 11 pre-defined categories:

**Expense Categories:**
- 🍔 Food
- 🚗 Transport
- 💡 Bills
- 🎬 Entertainment
- 🛍️ Shopping
- ⚕️ Health
- 📚 Education

**Income Categories:**
- 💼 Salary
- 💻 Freelance
- 📈 Investment

**General:**
- 📌 Other

## 🎯 Functional Requirements

✅ **Input Validation**
- No empty fields allowed
- Amount must be greater than 0
- All fields are required

✅ **Responsive Design**
- Mobile-optimized (320px+)
- Tablet-friendly (768px+)
- Desktop-enhanced (1024px+)

✅ **Clear UI Hierarchy**
- Balance Summary → Add Transaction Form → Transaction List
- Logical flow and easy navigation

## 💾 Data Persistence

All data is stored in your browser's LocalStorage:
- Transactions are automatically saved
- Data persists after page reload
- No server required
- Privacy-focused (data stays on your device)

## 🎨 Color Scheme

### Light Mode
- Primary: Purple gradient (#667eea → #764ba2)
- Income: Green (#10b981)
- Expense: Red (#ef4444)
- Background: Light gray (#f8fafc)

### Dark Mode
- Background: Dark blue (#0f172a)
- Cards: Slate (#1e293b)
- Text: Light (#f1f5f9)
- Maintains color-coded income/expense

## 🌟 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

Requires modern browser with ES6+ support and LocalStorage API.

## 📱 Responsive Breakpoints

- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

## 🔒 Privacy

- All data is stored locally in your browser
- No external servers or databases
- No tracking or analytics
- Your financial data stays private

## 🚧 Future Enhancements

Potential features for future versions:
- Multiple currency support
- Budget goals and alerts
- Recurring transactions
- Advanced filtering (by category, amount range)
- Data backup/restore
- Print functionality
- More chart types
- Custom categories

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

This is a standalone project, but feel free to fork and customize it for your needs!

## 💡 Tips

1. **Regular Updates** - Add transactions daily for accurate tracking
2. **Use Categories** - Proper categorization helps with expense analysis
3. **Review Charts** - Check your spending patterns weekly
4. **Export Regularly** - Download CSV backups of your data
5. **Dark Mode** - Use dark mode for comfortable night-time tracking

## 🎓 Learning Resources

This project demonstrates:
- DOM manipulation
- Event handling
- LocalStorage API
- Form validation
- Responsive design
- CSS animations
- Chart.js integration
- ES6+ JavaScript features

Perfect for learning modern web development!

---

**Built with ❤️ using HTML, CSS & JavaScript**

Enjoy tracking your expenses! 💰✨
