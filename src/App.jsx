import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";

const App = () => (
        <div className="min-h-screen">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/artwork/:id" element={<Home />} />
            </Routes>
        </div>
);

export default App;

