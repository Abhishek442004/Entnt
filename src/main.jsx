// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import App from './App.jsx'
// import '../src/styles/global.css'


// // Initialize MSW for API mocking
// async function enableMocking() {
//   if (typeof window === 'undefined') {
//     return
//   }

//   const { worker } = await import('./services/mockApi.js')
//   return worker.start({
//     onUnhandledRequest: 'bypass',
//   })
// }

// enableMocking().then(() => {
//   ReactDOM.createRoot(document.getElementById('root')).render(
//     <React.StrictMode>
//       <App />
//     </React.StrictMode>,
//   )
// })




















import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
// import '../src/styles/global.css';
import './index.css';


// Initialize MSW for API mocking (browser only)
async function enableMocking() {
  // Skip if not in a browser (SSR / Node)
  if (typeof window === 'undefined') return;

  try {
    // Initialize database first
    const { initializeDatabase, clearDatabase } = await import('./services/database.js');
    
    // For development, you can uncomment the next line to clear and re-initialize the database
    // await clearDatabase();
    
    await initializeDatabase();
    
    const { worker } = await import('./services/mockApi.js');
    return worker.start({
      onUnhandledRequest: 'bypass', // allow real network requests for unhandled calls
      serviceWorker: {
        url: '/mockServiceWorker.js', // explicit path for prod hosting
      },
      quiet: true,
    });
  } catch (err) {
    console.error('MSW worker failed to start:', err);
  }
}

// Start MSW and then render the app
enableMocking().then(() => {
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
