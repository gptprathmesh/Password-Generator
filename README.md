# 🔐 Password Generator

A simple, responsive, and interactive **Password Generator** built using React.js and Tailwind CSS. This application allows users to generate random passwords with customizable lengths and character options, making it easier to create strong passwords.

## ✨ Features

- **Custom Password Length:** Adjust password length from 6 to 100 characters using a slider.
- **Number Inclusion:** Option to include numerical digits (0–9).
- **Special Characters:** Option to include special symbols such as `!@#$%^&*()`.
- **Instant Generation:** Automatically generates a new password whenever the selected options change.
- **Copy to Clipboard:** Copy the generated password with a single click.
- **Responsive UI:** Clean and minimal interface with a dark theme.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| Tailwind CSS | Styling and layout |
| React Hooks | State management and optimization |
| Vite | Development environment |

## 📸 Preview

The application features a minimal dark-themed interface with:
- A generated password display field.
- A copy-to-clipboard button.
- A password length slider.
- Checkboxes for numbers and special characters.

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/USERNAME/REPOSITORY.git
```

### 2. Navigate to the Project Directory

```bash
cd REPOSITORY
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal (usually `http://localhost:5173/`).

## 📂 Project Structure

```text
password-generator/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## ⚙️ How It Works

1. The application starts by generating a password with a default length of 8 characters.
2. Users can adjust the password length using the range slider.
3. Users can enable or disable numbers and special characters.
4. React automatically regenerates the password whenever the configuration changes.
5. The generated password can be copied using the clipboard button.

## 🧠 React Concepts Used

This project demonstrates practical usage of several React concepts:

- **useState:** Manages password length, number inclusion, special character inclusion, and generated password.
- **useCallback:** Optimizes the password generation and copy functions.
- **useEffect:** Automatically triggers password generation when dependencies change.
- **useRef:** Accesses the password input element for selection and copying.

## 🔮 Future Improvements

- Add password strength indicators.
- Include uppercase and lowercase character toggles.
- Add an option to exclude ambiguous characters (`0`, `O`, `1`, `l`).
- Add password generation history.
- Improve accessibility and mobile responsiveness.
- Add an option to guarantee at least one character from every selected category.

## 👨‍💻 Author

Developed as a React.js learning project to explore React Hooks, state management, event handling, and interactive UI development.

---

⭐ If you find this project useful, consider giving it a star!