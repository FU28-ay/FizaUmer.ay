import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import reportWebVitals from './reportWebVitals';
import FacebookemojisCounter from './Facebookemojis';
import ToggleModeComponent from './ToggleMoodComponent';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <React.Fragment> 
   <FacebookemojisCounter  type= "like"/> 
   < FacebookemojisCounter type= "Love"/> 
   < FacebookemojisCounter type= "happy"/> 
   <ToggleModeComponent></ToggleModeComponent>
    </React.Fragment>, 
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
