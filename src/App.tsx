import { useState } from 'react';
import LoginPage from './components/loginPage';
import MainDashboard from './components/MainDashboard';
import ReviewPage from './components/ReviewPage';
import RatingForm from './components/RatingForm';
import { ClassItem, View } from './types';
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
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

  // const [currentView, setCurrentView] = useState<View>('login');
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  // const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);

  // const handleLogin = () => {
  //   setIsLoggedIn(true);
  //   setCurrentView('dashboard');
  // };

  // const handleLogout = () => {
  //   setIsLoggedIn(false);
  //   setCurrentView('login');
  //   setSelectedClass(null);
  // };

  // const handleSelectClass = (classItem: ClassItem) => {
  //   setSelectedClass(classItem);
  //   setCurrentView('reviewPage');
  // };

  // const handleBackToDashboard = () => {
  //   setCurrentView('dashboard');
  //   setSelectedClass(null);
  // };

  // if (!isLoggedIn) {
  //   return <LoginPage onLogin={handleLogin} />;
  // }

  // if (currentView === 'dashboard') {
  //   return (
  //     <MainDashboard
  //       onSelectClass={handleSelectClass}
  //       onLogout={handleLogout}
  //     />
  //   );
  // }

  // if (currentView === 'reviewPage' && selectedClass) {
  //   return (
  //     <ReviewPage
  //       classItem={selectedClass}
  //       onBack={handleBackToDashboard}
  //     />
  //   );
  // }

  // return <MainDashboard onSelectClass={handleSelectClass} onLogout={handleLogout} />;
}