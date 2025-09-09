import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import RecipeDetails from './components/RecipeDetails';
import FavouritesPage from './components/FavouritesPage';
import Header from './components/Header';
import {
  addFavouriteMeal,
  removeFavouriteMeal,
  isMealFavourited,
} from './components/FavouritesUtils';

const UNDER_30_MIN_MEALS = [
  'Chicken Handi',
  'Arrabiata',
  'Teriyaki Chicken Casserole',
  'Beef and Mustard Pie',
  'Vegetable Soup',
  'Tuna and Egg Salad',
];

function App() {
  const [ingredient, setIngredient] = useState('');
  const [meals, setMeals] = useState([]);
  const [under30Only, setUnder30Only] = useState(false);
  const [excludeIngredients, setExcludeIngredients] = useState('');

  const handleSearch = async () => {
    if (!ingredient.trim()) return;

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      const data = await response.json();
      let fetchedMeals = data.meals || [];

      if (excludeIngredients.trim()) {
        const excludeList = excludeIngredients
          .toLowerCase()
          .split(',')
          .map((i) => i.trim());

        const detailsPromises = fetchedMeals.map((meal) =>
          fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`
          ).then((res) => res.json())
        );

        const allDetails = await Promise.all(detailsPromises);

        fetchedMeals = fetchedMeals.filter((meal, index) => {
          const mealDetails = allDetails[index].meals[0];
          const mealIngredients = Array.from({ length: 20 }, (_, i) => i + 1)
            .map((n) => mealDetails[`strIngredient${n}`])
            .filter(Boolean)
            .map((ing) => ing.toLowerCase());

          return !excludeList.some((ex) =>
            mealIngredients.some((ing) => ing.includes(ex))
          );
        });
      }

      setMeals(fetchedMeals);
    } catch (error) {
      console.error('Error fetching meals:', error);
    }
  };

  return (
    <Router>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
              <h1 style={{ textAlign: 'center', color: '#FF6F61' }}>
                Welcome, Taylor 👋
              </h1>
              <p style={{ textAlign: 'center', fontSize: '18px' }}>
                Enter an ingredient to get meal suggestions!
              </p>

              {/* Search input and button */}
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <input
                  type="text"
                  value={ingredient}
                  onChange={(e) => setIngredient(e.target.value)}
                  placeholder="e.g., chicken"
                  style={{
                    padding: '10px',
                    width: '250px',
                    marginRight: '10px',
                    borderRadius: '8px',
                    border: '1px solid #ccc',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                  }}
                />
                <button
                  onClick={handleSearch}
                  style={{
                    padding: '10px 15px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: '#FF6F61',
                    color: 'white',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                  }}
                >
                  Search
                </button>
              </div>

              {/* Filters */}
              <div
                style={{
                  textAlign: 'center',
                  marginBottom: '25px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '20px',
                  flexWrap: 'wrap',
                }}
              >
                {/* Under 30 mins */}
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: '#FFE5E0',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={under30Only}
                    onChange={() => setUnder30Only(!under30Only)}
                    style={{
                      marginRight: '8px',
                      width: '18px',
                      height: '18px',
                      cursor: 'pointer',
                    }}
                  />
                  Under 30 mins
                </label>

                {/* Exclude ingredients */}
                <input
                  type="text"
                  value={excludeIngredients}
                  onChange={(e) => setExcludeIngredients(e.target.value)}
                  placeholder="Exclude ingredients (comma separated)"
                  style={{
                    padding: '10px',
                    width: '300px',
                    borderRadius: '8px',
                    border: '1px solid #ccc',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                  }}
                />
              </div>

              {/* Meal cards */}
              {meals.length > 0 ? (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                    gap: '20px',
                  }}
                >
                  {meals
                    .filter((meal) =>
                      under30Only
                        ? UNDER_30_MIN_MEALS.includes(meal.strMeal)
                        : true
                    )
                    .map((meal) => (
                      <div
                        key={meal.idMeal}
                        style={{
                          border: '1px solid #ddd',
                          borderRadius: '12px',
                          boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                          padding: '15px',
                          textAlign: 'center',
                          transition: 'transform 0.2s',
                          backgroundColor: 'white',
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.transform = 'scale(1.03)')
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.transform = 'scale(1)')
                        }
                      >
                        <h3>{meal.strMeal}</h3>
                        <img
                          src={meal.strMealThumb}
                          alt={meal.strMeal}
                          width="100%"
                          style={{
                            borderRadius: '12px',
                            maxHeight: '200px',
                            objectFit: 'cover',
                          }}
                        />
                        <div style={{ marginTop: '12px' }}>
                          <Link to={`/recipe/${meal.idMeal}`}>
                            <button
                              style={{
                                padding: '8px 12px',
                                borderRadius: '8px',
                                border: 'none',
                                backgroundColor: '#FF6F61',
                                color: 'white',
                                cursor: 'pointer',
                                marginRight: '5px',
                                fontWeight: 'bold',
                              }}
                            >
                              View Recipe
                            </button>
                          </Link>
                          {isMealFavourited(meal.idMeal) ? (
                            <button
                              onClick={() => {
                                removeFavouriteMeal(meal.idMeal);
                                setMeals([...meals]);
                              }}
                              style={{
                                padding: '8px 12px',
                                borderRadius: '8px',
                                border: 'none',
                                backgroundColor: '#FFD700',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                              }}
                            >
                              Remove Favourite
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                addFavouriteMeal(meal);
                                setMeals([...meals]);
                              }}
                              style={{
                                padding: '8px 12px',
                                borderRadius: '8px',
                                border: 'none',
                                backgroundColor: '#FFD700',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                              }}
                            >
                              Add Favourite
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <p
                  style={{
                    textAlign: 'center',
                    marginTop: '30px',
                    fontSize: '18px',
                  }}
                >
                  No meals found. Try something else.
                </p>
              )}
            </div>
          }
        />
        <Route path="/recipe/:id" element={<RecipeDetails />} />
        <Route path="/favourites" element={<FavouritesPage />} />
      </Routes>
    </Router>
  );
}

export default App;
