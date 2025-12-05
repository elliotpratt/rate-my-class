import LoginPage from './components/loginPage';
import SignupPage from './components/SignupPage';
import MainDashboard from './components/MainDashboard';
import ReviewPage from './components/ReviewPage';
import RatingForm from './components/RatingForm';
import { UserProvider } from './components/UserContext'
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