import NoteState from "./context/notes/NoteState";
import About from "./context/notes/About";
import Navbar from "./context/notes/Navbar";
import Home from "./context/notes/Home";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { BrowserRouter,Routes,Route } from "react-router-dom";



function App() {
  return (
    <BrowserRouter>
    <NoteState>
      
      
      <Routes>
                <Route path="/" element={<Home />} />
        

      
        
              
        <Route path="/about" element={<About />} />

        
        
      </Routes>
      <Navbar/>
    </NoteState>
    
    </BrowserRouter>
  );
}

export default App;
