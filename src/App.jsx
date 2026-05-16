import React, { useState } from "react";
import MainLayout from "./layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import LogoutModal from "./components/LogoutModal";

export default function App() {
  const [userId, setUserId] = useState("u2");
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  const handleLogoutConfirm = () => {
    setIsLogoutOpen(false);
    alert("Logged out securely!");
  };

  return (
    <>
      <MainLayout 
        currentUserId={userId} 
        onUserChange={setUserId} 
        onLogoutClick={() => setIsLogoutOpen(true)}
      >
        <Dashboard userId={userId} />
      </MainLayout>

      {/* Global Logout Modal Layer */}
      <LogoutModal 
        isOpen={isLogoutOpen} 
        onClose={() => setIsLogoutOpen(false)} 
        onConfirm={handleLogoutConfirm} 
      />
    </>
  );
}