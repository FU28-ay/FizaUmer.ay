import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import WeatherMoodWidget from './WeatherMoodWidget';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <WeatherMoodWidget image="Sunny" />
    <WeatherMoodWidget image="Rainy" />
    <WeatherMoodWidget image="Cloudy" />
  </React.StrictMode>
);

reportWebVitals();

