import React from 'react';
import './Specialities.css';

const specialities = [
  { name: 'Cardiology', description: 'Heart and blood vessels.' },
  { name: 'Dermatology', description: 'Skin, hair, and nails.' },
  { name: 'Neurology', description: 'Nervous system disorders.' },
  { name: 'Orthopedics', description: 'Bones, joints, and muscles.' },
  { name: 'Pediatrics', description: 'Medical care of infants.' },
];

const Specialities = () => {
  return (
    <section className="specialities-section">
      <h2 className="section-title">Our Specialities</h2>
      <div className="specialities-grid">
        {specialities.map((speciality, index) => (
          <div className="speciality-card" key={index}>
            <h3>{speciality.name}</h3>
            <p>{speciality.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Specialities;
