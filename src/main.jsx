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
    const { initializeDatabase, clearDatabase } = await import('./services/database.js');
    

    
    await initializeDatabase();
    
    const { worker } = await import('./services/mockApi.js');
    const registration = await worker.start({
      onUnhandledRequest: 'bypass', // allow real network requests for unhandled calls
      serviceWorker: {
        url: '/mockServiceWorker.js', // explicit path for prod hosting
      },
      quiet: true,
    });
    // Mark MSW ready for the app; if the controller isn't set yet, enable local DB fallback
    if (typeof window !== 'undefined') {
      window.__MSW_READY = !!navigator.serviceWorker?.controller;
      if (!window.__MSW_READY) {
        window.__USE_LOCAL_DB = true;
      }
    }
    return registration;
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
  // Mark app ready to prevent FOUC once React mounts
  if (typeof document !== 'undefined') {
    document.body.classList.add('app-ready')
  }
});
