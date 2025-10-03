import React, { useState } from 'react';
import SupervisorDashboard from './components/SupervisorDashboard/SupervisorDashboard';
import LoginPage from './components/LoginPage/LoginPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {!isLoggedIn ? (
        <LoginPage onLogin={() => setIsLoggedIn(true)} />
      ) : (
        <SupervisorDashboard onLogout={() => setIsLoggedIn(false)} />
      )}
    </div>
  );
}

export default App;
