import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';

import Header from './Header';
import MainSection from './MainSection';
import Specialities from './Specialities';
import Footer from './Footer';
import Login from './Login';
import RegisterPatient from './RegisterPatient';
import PatientProfile from './PatientProfile';
import Doctors from './Doctors';

import RegisterDoctor from './RegisterDoctor';
import LoginDoctor from './LoginDoctor';
import DoctorProfile from './DoctorProfile';
import DoctorPublicProfile from './DoctorPublicProfile';

import LoginRegisterSelector from './LoginRegisterSelector';

const AppContent = () => {
  const [theme, setTheme] = useState('light');
  const [patient, setPatient] = useState(JSON.parse(sessionStorage.getItem('patient')) || null);
  const [doctor, setDoctor] = useState(JSON.parse(sessionStorage.getItem('doctor')) || null);
  const navigate = useNavigate(); // Now correctly inside Router context

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  // Persist patient data to sessionStorage
  useEffect(() => {
    if (patient) {
      sessionStorage.setItem('patient', JSON.stringify(patient));
    } else {
      sessionStorage.removeItem('patient');
    }
  }, [patient]);

  // Persist doctor data to sessionStorage
  useEffect(() => {
    if (doctor) {
      sessionStorage.setItem('doctor', JSON.stringify(doctor));
    } else {
      sessionStorage.removeItem('doctor');
    }
  }, [doctor]);

  const handleLogout = () => {
    setPatient(null);
    setDoctor(null);
    sessionStorage.clear();
    navigate('/'); // Redirect to home or login page
  };

  return (
    <div className="App">
      <Header 
        theme={theme} 
        toggleTheme={toggleTheme} 
        patient={patient}
        doctor={doctor}
      />
      
      <Routes>
        <Route path="/" element={
          <>
            <MainSection />
            <Specialities />
          </>
        } />
        <Route path="/login-register" element={<LoginRegisterSelector />} />
        <Route path="/login" element={<Login setPatient={setPatient} />} />
        <Route path="/register" element={<RegisterPatient />} />
        <Route path="/register-doctor" element={<RegisterDoctor />} />
        <Route path="/login-doctor" element={<LoginDoctor setDoctor={setDoctor} />} />
        <Route 
          path="/profile" 
          element={patient ? <PatientProfile patient={patient} handleLogout={handleLogout} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/doctor-profile" 
          element={doctor ? <DoctorProfile doctor={doctor} handleLogout={handleLogout} /> : <Navigate to="/login-doctor" />} 
        />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctor-public-profile/:doctorEmail" element={<DoctorPublicProfile />} />
      </Routes>
      
      <Footer />
    </div>
  );
};

export default AppContent;