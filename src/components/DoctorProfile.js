import React, { useState, useEffect } from 'react';
import './PatientProfile.css'; // Reusing some styles for profile container

const DoctorProfile = ({ doctor, handleLogout }) => {
  const [upcomingSchedules, setUpcomingSchedules] = useState([]);
  const [loadingSchedules, setLoadingSchedules] = useState(true);
  const [errorSchedules, setErrorSchedules] = useState(null);

  useEffect(() => {
    const fetchSchedules = async () => {
      if (!doctor || !doctor.email) {
        setLoadingSchedules(false);
        return;
      }
      try {
        const response = await fetch(`http://localhost:3001/api/doctors/${doctor.email}/appointments`);
        if (response.ok) {
          const data = await response.json();
          setUpcomingSchedules(data);
        } else {
          setErrorSchedules('Failed to fetch schedules.');
        }
      } catch (err) {
        setErrorSchedules('Error fetching schedules.');
        console.error(err);
      } finally {
        setLoadingSchedules(false);
      }
    };
    fetchSchedules();
  }, [doctor]); // Re-fetch schedules if doctor object changes

  const imageUrl = doctor.image 
    ? `http://localhost:3001/uploads/${doctor.image}` 
    : 'https://via.placeholder.com/150'; // Placeholder image

  return (
    <div className="profile-container">
      <header className="profile-header">
        <img src={imageUrl} alt={`${doctor.name}'s profile`} className="profile-image" />
        <h1>{doctor.name}</h1>
      </header>

      <section className="profile-section patient-details">
        <h2>Personal Information</h2>
        <div className="details-grid">
          <p><strong>Email:</strong> {doctor.email}</p>
          <p><strong>Age:</strong> {doctor.age}</p>
          <p><strong>Gender:</strong> {doctor.gender}</p>
          <p><strong>Qualification:</strong> {doctor.qualification}</p>
          <p><strong>Specialization:</strong> {doctor.specialization}</p>
          <p><strong>Experience:</strong> {doctor.experience} years</p>
          <p><strong>Hospital Affiliation:</strong> {doctor.hospitalAffiliation}</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
            <button onClick={handleLogout} className="btn form-btn profile-action-btn">Logout</button>
        </div>
      </section>

      <section className="profile-section upcoming-schedules">
        <h2>Upcoming Schedules</h2>
        <div className="schedules-list">
          {loadingSchedules ? (
            <p>Loading schedules...</p>
          ) : errorSchedules ? (
            <p className="error-message">{errorSchedules}</p>
          ) : upcomingSchedules.length > 0 ? (
            upcomingSchedules.map(schedule => (
              <div key={schedule.id} className="appointment-card">
                <h3>Appointment with {schedule.patientName || 'Patient'}</h3>
                <p><strong>Date:</strong> {schedule.date}</p>
                <p><strong>Time:</strong> {schedule.time}</p>
                <p><strong>Patient Email:</strong> {schedule.patientEmail}</p>
              </div>
            ))
          ) : (
            <p>No upcoming schedules to display.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default DoctorProfile;
