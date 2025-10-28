# Vue 3 Todo App (with Pinia & Vue Router)

A functional Todo App built from scratch using Vue 3, Pinia, and Vue Router. This project persists data to the browser's `localStorage`.

**Live Demo:** [https://graceful-faun-b87ca1.netlify.app/](https://graceful-faun-b87ca1.netlify.app/)

---

## 📖 Description

This is a classic "Todo" application built to practice fundamental and intermediate Vue 3 concepts. It allows users to add, track, filter, and delete their tasks. All data is saved in `localStorage` so the list persists through page reloads.

---

## ✨ Features

- **Full CRUD:** Add, Read, Update (Mark as complete), and Delete todos.
- **Centralized State Management:** Uses **Pinia** to manage the todo list and filter state globally.
- **Local Persistence:** Data is automatically saved to `localStorage` using `watch` for data persistence.
- **Task Filtering:** Filter todos (All, Active, Completed) using reactive `computed properties`.
- **Routing:** A multi-page application (Home & About) using **Vue Router**.
- **Responsive Design:** Styled with Bootstrap 5 to look clean on desktop and mobile.
- **Component-Based:** Code is broken down into logical, reusable components (`TodoItem`, `HomeView`).

---

## 🛠️ Tech Stack

- **Frontend:** Vue 3 (Composition API)
- **State Management:** Pinia
- **Routing:** Vue Router
- **Styling:** Bootstrap 5
- **Build Tool:** Vite

---

## 🚀 Running the Project Locally

1.  Clone this repository:
    ```bash
    git clone https://github.com/argaaji120/vue-todo.git
    ```
2.  Navigate into the project folder:
    ```bash
    cd vue-todo
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Run the development server:
    ```bash
    npm run dev
    ```
5.  Compile and Minify for Production
    ```sh
    npm run build
    ```
6.  Lint with [ESLint](https://eslint.org/) (Optional)
    ```sh
    npm run lint
    ```
