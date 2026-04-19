import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header.jsx'; // Ensure the file is named 'header.js' or 'Header.js'
import Home from './components/Home';
import Signuptest from './components/Signuptest.jsx';

function App() {
    return (
        <>
            <Header/>
            <Home/>
            <Signuptest/>
        </>
    );
}

export default App;
