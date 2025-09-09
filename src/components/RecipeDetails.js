import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { addFavouriteMeal, removeFavouriteMeal, isMealFavourited } from './FavouritesUtils';

function RecipeDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await response.json();
        setMeal(data.meals[0]);
      } catch (error) {
        console.error('Error fetching meal details:', error);
      }
    };

    fetchMeal();
  }, [id]);

  if (!meal) return <p style={{ textAlign: 'center', marginTop: '30px' }}>Loading...</p>;

  const ingredients = Array.from({ length: 20 }, (_, i) => i + 1)
    .map((n) => meal[`strIngredient${n}`])
    .filter(Boolean);

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#FF6F61' }}>{meal.strMeal}</h1>
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          style={{
            borderRadius: '12px',
            maxWidth: '400px',
            width: '100%',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
          }}
        />
      </div>

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        {isMealFavourited(meal.idMeal) ? (
          <button
            onClick={() => {
              removeFavouriteMeal(meal.idMeal);
            }}
            style={{
              padding: '10px 15px',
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
            onClick={() => addFavouriteMeal(meal)}
            style={{
              padding: '10px 15px',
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

      <h2 style={{ color: '#FF6F61', marginBottom: '10px' }}>Ingredients</h2>
      <ul style={{ listStyle: 'none', padding: 0, textAlign: 'center', marginBottom: '20px' }}>
        {ingredients.map((ing, idx) => (
          <li
            key={idx}
            style={{
              display: 'inline-block',
              margin: '5px 10px',
              padding: '5px 10px',
              backgroundColor: '#FFE5E0',
              borderRadius: '8px',
            }}
          >
            {ing}
          </li>
        ))}
      </ul>

      <h2 style={{ color: '#FF6F61', marginBottom: '10px' }}>Instructions</h2>
      <p style={{ lineHeight: '1.6', textAlign: 'justify', maxWidth: '800px', margin: '0 auto' }}>
        {meal.strInstructions}
      </p>

      {meal.strYoutube && (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <a
            href={meal.strYoutube}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '10px 15px',
              borderRadius: '8px',
              backgroundColor: '#FF6F61',
              color: 'white',
              textDecoration: 'none',
              fontWeight: 'bold',
              display: 'inline-block',
              boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
           }}
          >
          Watch on YouTube
        </a>
      </div>)}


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

export default RecipeDetails;
