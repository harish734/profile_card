import "./App.css";
import { Input } from "./components/Input";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { UserCard } from "./components/UserCard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserCard />} />
        <Route path="/input" element={<Input />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
