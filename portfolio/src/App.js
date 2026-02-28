import React from 'react';
import './App.css';
import { MyNavbar } from './components/NavBar';
import { Banner} from './components/Banner';
import { Skill } from './components/Skill';
import {Projects} from './components/Projects'
import {Footer} from './components/Footer'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="App">
     <MyNavbar/>
     <Banner/>
     <Skill/> 
     <Projects/>
     <Footer/>
    </div>
  );
}

export default App;
