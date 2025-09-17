import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PostPage from "./pages/PostPage";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/list-post" />} />
        <Route path="/list-post" element={<PostPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
