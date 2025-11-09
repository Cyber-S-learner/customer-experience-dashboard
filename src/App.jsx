import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Surveys from './pages/Surveys';
import Responses from './pages/Responses';
import NotFound from './pages/NotFound';

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar onToggleSidebar={() => setSidebarOpen((s) => !s)} />
        <Sidebar open={sidebarOpen} />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/surveys" element={<Surveys />} />
          <Route path="/responses" element={<Responses />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
