import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddTask from "./pages/AddTask"; 

function App() {
  return (
    
      <Routes >
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddTask />} />
            <Route path="*" element={<Home />} /> 
      </Routes>
    
  );
}

export default App;
