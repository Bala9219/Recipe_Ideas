import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { removeFavouriteMeal, getFavouriteMeals } from './FavouritesUtils';

function FavouritesPage() {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    setFavourites(getFavouriteMeals());
  }, []);

  const handleRemove = (idMeal) => {
    removeFavouriteMeal(idMeal);
    setFavourites(getFavouriteMeals());
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#FF6F61' }}>⭐ Your Favourited Meals</h1>

      {favourites.length === 0 ? (
        <p style={{ textAlign: 'center', fontSize: '18px', marginTop: '20px' }}>
          You have no favourited meals yet.
        </p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '20px',
            marginTop: '20px',
          }}
        >
          {favourites.map((meal) => (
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
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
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
                  marginBottom: '10px',
                }}
              />
              <div>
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
                <button
                  onClick={() => handleRemove(meal.idMeal)}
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
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <Link to="/">
          <button
            style={{
              padding: '10px 15px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#FF6F61',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            Back to Search
          </button>
        </Link>
      </div>
    </div>
  );
}

export default FavouritesPage;
