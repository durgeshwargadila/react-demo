import {useState} from 'react';
import './App.css';
import Logo from './Logo';
import Home from './Home';
import Contact from './Contact';
import Aboutus from './Aboutus';

function App() {
    const [page, setPage] = useState('home')
    return (
        <div>
            <Logo />
            <button onClick={() => setPage('home')}>Home</button>
            <button onClick={() => setPage('aboutus')}>About Us</button>
            <button onClick={() => setPage('contact')}>Contact</button>
            {page === 'home' && <Home />}
            {page === 'aboutus' && <Aboutus />}
            {page === 'contact' && <Contact />} 
        </div>
    );
  }
  export default App;