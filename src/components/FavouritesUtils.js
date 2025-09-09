// Helper functions for localStorage
export const getFavouriteMeals = () => {
  return JSON.parse(localStorage.getItem('favourites') || '[]');
};

export const addFavouriteMeal = (meal) => {
  const favourites = getFavouriteMeals();
  if (!favourites.find((m) => m.idMeal === meal.idMeal)) {
    favourites.push(meal);
    localStorage.setItem('favourites', JSON.stringify(favourites));
  }
};

export const removeFavouriteMeal = (idMeal) => {
  let favourites = getFavouriteMeals();
  favourites = favourites.filter((m) => m.idMeal !== idMeal);
  localStorage.setItem('favourites', JSON.stringify(favourites));
};

export const isMealFavourited = (idMeal) => {
  const favourites = getFavouriteMeals();
  return favourites.some((m) => m.idMeal === idMeal);
};
