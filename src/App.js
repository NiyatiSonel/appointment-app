import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppContent from './components/AppContent'; // Import the new component
import './App.css';

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;