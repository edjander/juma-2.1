import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import RoteirosPage from "./pages/RoteirosPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/roteiros" element={<RoteirosPage />} />
        <Route path="*" element={<Navigate to="/roteiros" />} />
      </Routes>
    </Router>
  );
}

export default App;


