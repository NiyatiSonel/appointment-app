import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './PatientProfile.css'; // Reusing some styles
import './DoctorPublicProfile.css'; // New CSS file for specific styles
import BookingConfirmationModal from './BookingConfirmationModal'; // Import the new modal component

const DoctorPublicProfile = () => {
  const { doctorEmail } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [availableTimeSlots, setAvailableTimeSlots] = useState([]);
  const [loadingTimeSlots, setLoadingTimeSlots] = useState(false);
  const [timeSlotsError, setTimeSlotsError] = useState(null);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false); // New state for modal visibility

  // Calculate min booking date (current date + 2 days)
  const getMinBookingDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 2); // Add 2 days
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [minBookingDate, setMinBookingDate] = useState(getMinBookingDate());

  // Fetch doctor details
  useEffect(() => {
    const fetchDoctorDetails = async () => {
      try {
        const response = await fetch(`http://localhost:3001/api/doctors/${doctorEmail}`);
        if (response.ok) {
          const data = await response.json();
          setDoctor(data);
        } else {
          setError('Doctor not found');
        }
      } catch (err) {
        setError('An error occurred while fetching doctor details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctorDetails();
  }, [doctorEmail]);

  // Fetch available time slots when date or doctor changes
  useEffect(() => {
    const fetchAvailableTimeSlots = async () => {
      if (!selectedDate || !doctorEmail) {
        setAvailableTimeSlots([]);
        return;
      }

      setLoadingTimeSlots(true);
      setTimeSlotsError(null);
      try {
        const response = await fetch(`http://localhost:3001/api/doctors/${doctorEmail}/availability?date=${selectedDate}`);
        if (response.ok) {
          const data = await response.json();
          setAvailableTimeSlots(data.availableSlots);
          setSelectedTime(''); // Reset selected time when date changes
        } else {
          setTimeSlotsError('Failed to fetch available time slots.');
          setAvailableTimeSlots([]);
        }
      } catch (err) {
        setTimeSlotsError('Error fetching available time slots.');
        setAvailableTimeSlots([]);
        console.error(err);
      } finally {
        setLoadingTimeSlots(false);
      }
    };

    fetchAvailableTimeSlots();
  }, [selectedDate, doctorEmail]); // Re-fetch when selectedDate or doctorEmail changes

  const handleConfirmAppointment = () => {
    if (!selectedDate || !selectedTime) {
      alert('Please select a date and time for the appointment.');
      return;
    }
    // Also re-validate if selected date is still valid (in case user changed system date)
    if (selectedDate < minBookingDate) {
        alert('Please select a date at least two days from today.');
        return;
    }

    const patientData = JSON.parse(sessionStorage.getItem('patient'));
    if (!patientData || !patientData.email) {
      alert('You must be logged in as a patient to book an appointment.');
      navigate('/login'); // Redirect to login if not logged in as patient
      return;
    }

    setShowConfirmationModal(true); // Open the modal
  };

  const handleAgreeProceedToPay = async () => {
    setShowConfirmationModal(false); // Close modal before booking
    const patientData = JSON.parse(sessionStorage.getItem('patient'));
    
    try {
      const response = await fetch('http://localhost:3001/api/appointments/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          patientEmail: patientData.email,
          doctorEmail: doctor.email,
          doctorName: doctor.name,
          speciality: doctor.specialization,
          date: selectedDate,
          time: selectedTime
        })
      });

      if (response.ok) {
        alert('Appointment booked successfully!');
        navigate('/profile'); // Redirect to patient profile
      } else {
        const errorData = await response.json();
        alert(`Failed to book appointment: ${errorData.message}`);
      }
    } catch (err) {
      console.error('Error booking appointment:', err);
      alert('An error occurred while booking the appointment.');
    }
  };

  const handleCloseModal = () => {
    setShowConfirmationModal(false);
  };

  if (loading) {
    return <div className="profile-container">Loading doctor profile...</div>;
  }


  if (error) {
    return <div className="profile-container error-message">{error}</div>;
  }

  if (!doctor) {
    return <div className="profile-container error-message">Doctor details not available.</div>;
  }

  const imageUrl = doctor.image 
    ? `http://localhost:3001/uploads/${doctor.image}` 
    : 'https://via.placeholder.com/150'; // Placeholder image

  return (
    <div className="profile-container">
      <header className="profile-header">
        <img src={imageUrl} alt={`${doctor.name}'s profile`} className="profile-image" />
        <h1>Dr.{doctor.name}</h1>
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
      </section>

      <section className="profile-section appointment-booking">
        <h2>Book an Appointment</h2>
        <div className="booking-calendar">
          <h3>Select Date:</h3>
          <input 
            type="date" 
            value={selectedDate} 
            onChange={(e) => setSelectedDate(e.target.value)} 
            className="form-control"
            min={minBookingDate} // Set the minimum selectable date
          />
          <h3>Available Time Slots:</h3>
          {loadingTimeSlots ? (
            <p>Loading time slots...</p>
          ) : timeSlotsError ? (
            <p className="error-message">{timeSlotsError}</p>
          ) : availableTimeSlots.length > 0 ? (
            <div className="time-slots">
              {availableTimeSlots.map(slot => (
                <button 
                  key={slot} 
                  className={`time-slot-btn ${selectedTime === slot ? 'selected' : ''}`}
                  onClick={() => setSelectedTime(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          ) : (
            <p>No available slots for this date.</p>
          )}
          {selectedDate && selectedTime && (
            <p className="selected-appointment-info">
              You selected: {selectedDate} at {selectedTime}
            </p>
          )}
          <button className="btn form-btn" onClick={handleConfirmAppointment} disabled={!selectedDate || !selectedTime}>
            Confirm Appointment
          </button>
        </div>
      </section>

      <BookingConfirmationModal
        show={showConfirmationModal}
        onClose={handleCloseModal}
        onAgree={handleAgreeProceedToPay}
        bookingDetails={{ doctorName: doctor ? doctor.name : '', date: selectedDate, time: selectedTime }}
      />
    </div>
  );
};

export default DoctorPublicProfile;