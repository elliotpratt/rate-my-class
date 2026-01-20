import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import MainDashboard from './pages/MainDashboard';
import ReviewPage from './pages/ReviewPage';
import RatingForm from './pages/RatingForm';
import { UserProvider } from './components/UserContext';
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/home" element={<MainDashboard />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/rating/:courseID" element={<RatingForm />} />
          <Route path="/reviews/:courseID" element={<ReviewPage />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}