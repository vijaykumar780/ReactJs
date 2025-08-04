import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App, { BasicButtons, Routing } from './App';
import reportWebVitals from './reportWebVitals';
import { RenderImage } from './App';
import { MethodWithArgs } from './App';
import { Listing, IpAddress, Navbar } from './App';
import LoginPage from './LoginPage';
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Navbar />
      <RenderImage />
      <MethodWithArgs name="ReactJs" id={1} />
      <Listing list={['Name', 'Person1', 'Name1', 'Person2']} />
      <BasicButtons />
      <IpAddress />
      <Routing />
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
