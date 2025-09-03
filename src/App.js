import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchJoke = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://official-joke-api.appspot.com/random_joke');
      if (!response.ok) {
        throw new Error('Oops! The joke factory is closed. Please try again.');
      }
      const data = await response.json();
      setJoke({ setup: data.setup, punchline: data.punchline });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="app">
      <div className="joke-card">
        {/* Conditional Rendering Logic */}
        {loading && <div className="loader"></div>}
        
        {error && <p className="error">{error}</p>}

        {joke && !loading && !error && (
          <div>
            <p className="joke-setup">{joke.setup}</p>
            <p className="joke-punchline">{joke.punchline}</p>
          </div>
        )}
      </div>
      
      <button className="new-joke-btn" onClick={fetchJoke} disabled={loading}>
        {loading ? 'Thinking...' : 'Get Another Joke'}
      </button>
    </div>
  );
}

export default App;

// import React, { useState, useEffect } from 'react';
// import './App.css';

// // It's a best practice to store your API key in an environment variable.
// // Create a .env.local file in your project's root and add:
// // REACT_APP_RAPIDAPI_KEY=your_key_here
// const rapidApiKey = process.env.REACT_APP_RAPIDAPI_KEY;

// function App() {
//   // State will now hold a single string for the joke
//   const [joke, setJoke] = useState(''); 
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const fetchJoke = async () => {
//     setLoading(true);
//     setError(null);
    
//     // API URL and options with headers
//     const url = 'https://humor-jokes-and-memes.p.rapidapi.com/jokes/random?max-length=200&include-tags=one_liner&min-rating=7&exclude-tags=nsfw';
//     const options = {
//       method: 'GET',
//       headers: {
//         'X-RapidAPI-Key': 'd85849cef0mshda2ae4370f8f54cp1c5739jsndcff8c7e657f', // Your key from environment variable
//         'X-RapidAPI-Host': 'humor-jokes-and-memes.p.rapidapi.com'
//       }
//     };

//     try {
//       const response = await fetch(url, options);
//       if (!response.ok) {
//         throw new Error('API request failed. Check your API key or subscription.');
//       }
//       const data = await response.json();
      
//       // Correctly set the joke from the API's response structure
//       setJoke(data.joke); 

//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchJoke();
//   }, []);

//   return (
//     <div className="app">
//       <div className="joke-card">
//         {loading && <div className="loader"></div>}
        
//         {error && <p className="error">{error}</p>}

//         {/* Updated JSX to display a single joke string */}
//         {joke && !loading && !error && (
//           <p className="joke-punchline">{joke}</p>
//         )}
//       </div>
      
//       <button className="new-joke-btn" onClick={fetchJoke} disabled={loading}>
//         {loading ? 'Thinking...' : 'Get Another Joke'}
//       </button>
//     </div>
//   );
// }

// export default App;