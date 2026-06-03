import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.jsx';
import Home from './pages/Home.jsx';
import Play from './pages/Play.jsx';
import Grounds from './pages/Grounds.jsx';
import VenueDetail from './pages/VenueDetail.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Bookings from './pages/Bookings.jsx';
import './styles.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'play', element: <Play /> },
      { path: 'grounds', element: <Grounds /> },
      { path: 'venues/:venueId', element: <VenueDetail /> },
      { path: 'bookings', element: <Bookings /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
