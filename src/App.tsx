import { useState } from 'react';
import LoginPage from './components/loginPage';
import MainDashboard from './components/MainDashboard';
import ReviewPage from './components/ReviewPage';
import { ClassItem, View } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('login');
    setSelectedClass(null);
  };

  const handleSelectClass = (classItem: ClassItem) => {
    setSelectedClass(classItem);
    setCurrentView('reviewPage');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedClass(null);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (currentView === 'dashboard') {
    return (
      <MainDashboard
        onSelectClass={handleSelectClass}
        onLogout={handleLogout}
      />
    );
  }

  if (currentView === 'reviewPage' && selectedClass) {
    return (
      <ReviewPage
        classItem={selectedClass}
        onBack={handleBackToDashboard}
      />
    );
  }

  return <MainDashboard onSelectClass={handleSelectClass} onLogout={handleLogout} />;
}