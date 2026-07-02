import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<div>Signin</div>} />
      </Routes>
    </BrowserRouter>
    
  );
}

export default App;
