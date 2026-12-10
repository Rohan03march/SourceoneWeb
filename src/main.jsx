import React from 'react';
import ReactDOM from 'react-dom/client';

// Vendor styles
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'aos/dist/aos.css';
import 'swiper/css/bundle';
import 'glightbox/dist/css/glightbox.min.css';

// Bootstrap JS
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// App styles
import '../assets/css/main.css';
import './styles/pages.css';

import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
