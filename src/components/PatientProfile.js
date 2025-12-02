import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './PatientProfile.css';

const PatientProfile = ({ patient, handleLogout }) => {
  const [appointments, setAppointments] = useState([]); // All fetched appointments
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [historyAppointments, setHistoryAppointments] = useState([]);
  const [loadingAppointments, setLoadingAppointments] = useState(true);
  const [errorAppointments, setErrorAppointments] = useState(null);
  const [showHistory, setShowHistory] = useState(false); // New state for history view
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!patient || !patient.email) {
        setLoadingAppointments(false);
        return;
      }
      setLoadingAppointments(true);
      setErrorAppointments(null);
      try {
        const response = await fetch(`http://localhost:3001/api/patients/${patient.email}/appointments`);
        if (response.ok) {
          const data = await response.json();
          const now = new Date();
          const upcoming = data.filter(appt => new Date(appt.date) >= now);
          const history = data.filter(appt => new Date(appt.date) < now);
          
          setAppointments(data); // Store all appointments
          setUpcomingAppointments(upcoming);
          setHistoryAppointments(history);
        } else {
          setErrorAppointments('Failed to fetch appointments.');
        }
      } catch (err) {
        setErrorAppointments('Error fetching appointments.');
        console.error(err);
      } finally {
        setLoadingAppointments(false);
      }
    };
    fetchAppointments();
  }, [patient]);

  const handleCancelAppointment = async (appointmentId, redirect = false, doctorEmail = null) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        const response = await fetch(`http://localhost:3001/api/appointments/${appointmentId}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          // Update local state for both upcoming and history
          setUpcomingAppointments(prev => prev.filter(appt => appt.id !== appointmentId));
          setHistoryAppointments(prev => prev.filter(appt => appt.id !== appointmentId));
          setAppointments(prev => prev.filter(appt => appt.id !== appointmentId)); // Update all appointments state
          alert('Appointment cancelled successfully!');
          if (redirect && doctorEmail) {
            navigate(`/doctor-public-profile/${doctorEmail}`);
          }
          return true;
        } else {
          alert('Failed to cancel appointment.');
          return false;
        }
      } catch (error) {
        console.error('Error cancelling appointment:', error);
        alert('An error occurred while cancelling the appointment.');
        return false;
      }
    }
    return false;
  };

  const handleRescheduleAppointment = async (appointmentId, doctorEmail) => {
    const cancelled = await handleCancelAppointment(appointmentId, true, doctorEmail);
    if (!cancelled) {
      return;
    }
  };

  if (!patient) {
    return (
      <div className="profile-container">
        <p>Please log in to view your profile.</p>
      </div>
    );
  }

  const appointmentsToDisplay = showHistory ? historyAppointments : upcomingAppointments;
  const sectionTitle = showHistory ? 'Appointment History' : 'Upcoming Appointments';

  return (
    <div className="profile-container">
      <header className="profile-header">
        <h1>Patient Profile</h1>
      </header>

      <section className="profile-section patient-details">
        <h2>Personal Information</h2>
        <div className="details-grid">
          <p><strong>Name:</strong> {patient.name}</p>
          <p><strong>Email:</strong> {patient.email}</p>
          <p><strong>Age:</strong> {patient.age}</p>
          <p><strong>Contact:</strong> {patient.contact}</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>
          <Link to="/doctors" className="btn book-appointment-btn profile-action-btn">Book Appointment</Link>
          <button onClick={() => setShowHistory(true)} className="btn form-btn profile-action-btn">Patient History</button>
          <button onClick={handleLogout} className="btn form-btn profile-action-btn">Logout</button>
        </div>
      </section>

      <section className="profile-section upcoming-appointments">
        <h2>{sectionTitle}</h2>
        {showHistory && (
          <button onClick={() => setShowHistory(false)} className="btn form-btn" style={{marginBottom: '20px'}}>
            View Upcoming Appointments
          </button>
        )}
        <div className="appointments-list">
          {loadingAppointments ? (
            <p>Loading appointments...</p>
          ) : errorAppointments ? (
            <p className="error-message">{errorAppointments}</p>
          ) : appointmentsToDisplay.length > 0 ? (
            appointmentsToDisplay.map(appt => (
              <div key={appt.id} className="appointment-card">
                <h3>{appt.speciality} with {appt.doctorName}</h3>
                <p><strong>Date:</strong> {appt.date}</p>
                <p><strong>Time:</strong> {appt.time}</p>
                <div className="appointment-actions">
                  {!showHistory && ( // Only show reschedule/cancel for upcoming
                    <>
                      <button onClick={() => handleRescheduleAppointment(appt.id, appt.doctorEmail)} className="btn reschedule-btn">Reschedule</button>
                      <button onClick={() => handleCancelAppointment(appt.id)} className="btn cancel-btn">Cancel</button>
                    </>
                  )}
                  {showHistory && (
                    <p>Status: Completed/Cancelled</p>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p>{showHistory ? 'No past appointments found.' : 'No upcoming appointments found.'}</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default PatientProfile;
