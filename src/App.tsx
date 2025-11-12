import LoginPage from './components/loginPage';
import MainDashboard from './components/MainDashboard';
import ReviewPage from './components/ReviewPage';
import RatingForm from './components/RatingForm';
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/home" element={<MainDashboard />} />
      <Route path="/rating/:courseID" element={<RatingForm />} />
      <Route path="/reviews/:courseID" element={<ReviewPage />} />
    </Routes>
    </BrowserRouter>
  );
}