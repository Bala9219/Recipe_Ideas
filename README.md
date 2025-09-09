# 🍽️ Taylor's Recipe Finder

Welcome to **Taylor's Recipe Finder**, a modern and responsive React application designed for busy professionals like Taylor who want quick and delicious recipe suggestions based on available ingredients.

Powered by [TheMealDB API](https://www.themealdb.com/api.php), this app lets users:

- Search meals by ingredient
- Exclude unwanted ingredients (e.g., allergies or dislikes)
- Filter meals that take **under 30 minutes**
- View detailed recipe instructions
- Watch recipe videos on YouTube (if available)
- ⭐ Save meals to a local **Favourites** list (stored in localStorage)

---

## 🔍 Features

### ✅ Ingredient-Based Search
Type in ingredients (e.g., `chicken`, `rice`) to get recipe suggestions.

### ❌ Exclude Ingredients
Avoid recipes containing ingredients you don’t want (e.g., `tomato`, `milk`).

### 🕒 Under 30 Minutes Filter
Enable this toggle to only show quick meals (manually tagged).

### ⭐ Favourites
Add or remove meals from your favourites list. Stored in browser localStorage.

### 🎥 YouTube Recipes
If a recipe has a YouTube tutorial, a link button will appear.

### 📱 Responsive UI
Clean, modern, mobile-friendly design.

---

## 🧪 Live Demo




## 🚀 Tech Stack

- **Frontend:** React (with Hooks)
- **Routing:** `react-router-dom`
- **Styling:** Inline CSS for simplicity
- **Data:** [TheMealDB API](https://www.themealdb.com/api.php)
- **Storage:** Browser localStorage (for favourites)

---

## 📂 Project Structure

taylor-recipes/
├── public/
├── src/
│ ├── components/
│ │ ├── FavouritesPage.js
│ │ ├── FavouritesUtils.js
│ │ ├── Header.js
│ │ └── RecipeDetails.js
│ ├── App.js
│ └── index.js
├── package.json
└── README.md

## Install dependencies
npm install

## Start the development server
npm start

The app will open at **http://localhost:3000**
