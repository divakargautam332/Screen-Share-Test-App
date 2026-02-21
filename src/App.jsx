import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import ScreenTest from "./Pages/ScreenTest";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/screen-test" element={<ScreenTest />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;