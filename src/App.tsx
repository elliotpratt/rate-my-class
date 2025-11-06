import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from './components/LoginPage';
import MainDashboard from './components/MainDashboard';
import RatingForm from './components/RatingForm';
import ReviewPage from './components/ReviewPage';

function App() {
    return (
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/home" element={<MainDashboard />} />
            <Route path="/rating" element={<RatingForm />} />
            <Route path="/reviews/:courseID" element={<ReviewPage />} />
        </Routes>
        </BrowserRouter>
    );
}

export default App