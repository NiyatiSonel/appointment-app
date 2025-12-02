import React from 'react';
import './Modal.css'; // Reusing modal base styles

const BookingConfirmationModal = ({ show, onClose, onAgree, bookingDetails }) => {
  if (!show) {
    return null;
  }

  const { doctorName, date, time } = bookingDetails;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Confirm Your Appointment</h2>
        <p className="selected-appointment-info">
          You are about to book an appointment with <strong>Dr. {doctorName}</strong> on <strong>{date}</strong> at <strong>{time}</strong>.
        </p>
        <h3>Important Conditions:</h3>
        <ul className="booking-conditions">
          <li>If you cancel the appointment 2 days before the appointed day, only 50% of the fees will be refunded.</li>
          <li>Same day cancellation is not allowed, meaning 0% refund.</li>
          <li>Rescheduling on the same day or a day before is not possible.</li>
        </ul>
        <div className="modal-actions">
          <button className="btn form-btn" onClick={onAgree}>I agree, proceed to pay</button>
          <button className="btn cancel-btn" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmationModal;
