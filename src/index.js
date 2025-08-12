import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Home from './Component/Home/Home'
import Contact from "./Component/Contact/Contact";
import Blog from "./Component/Blog/Blog";
import About from "./Component/About/About";
import Services from "./Component/Services/Services";
import Nav from "./Component/Nav/Nav";
import Header from "./Component/Header/Header";
import Footer from "./Component/Footer/Footer";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App/>
    <Nav/>
    <Header/>
    <Home/>
    <Contact/>
    <Blog/>
    <About/>
    <Services />
    <Footer/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
