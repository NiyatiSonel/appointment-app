import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Doctors.css";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [specialization, setSpecialization] = useState("");
  const [hospital, setHospital] = useState("");
  // New temporary states for inputs
  const [tempSpecialization, setTempSpecialization] = useState("");
  const [tempHospital, setTempHospital] = useState("");

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/doctors");
        if (response.ok) {
          const data = await response.json();
          setDoctors(data);
          // Initial filter application
          setFilteredDoctors(data);
        } else {
          console.error("Failed to fetch doctors");
        }
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };
    fetchDoctors();
  }, []);

  // Effect to re-filter doctors when specialization or hospital state changes
  useEffect(() => {
    let filtered = doctors;
    if (specialization) {
      filtered = filtered.filter((doctor) =>
        doctor.specialization
          .toLowerCase()
          .includes(specialization.toLowerCase())
      );
    }
    if (hospital) {
      filtered = filtered.filter((doctor) =>
        doctor.hospitalAffiliation
          .toLowerCase()
          .includes(hospital.toLowerCase())
      );
    }
    setFilteredDoctors(filtered);
  }, [specialization, hospital, doctors]); // Depend on these states

  // Function to apply filters from temporary states
  const handleApplyFilters = () => {
    setSpecialization(tempSpecialization);
    setHospital(tempHospital);
  };

  return (
    <div className="doctors-page">
      <h1 className="doctors-page-title">Our Doctors</h1>
      <div className="doctors-content-wrapper">
        <div className="filter-panel">
          <h3>Filter Doctors</h3>
          <div className="filter-group">
            <label htmlFor="specialization">Specialization</label>
            <input
              type="text"
              id="specialization"
              value={tempSpecialization} // Use temporary state
              onChange={(e) => setTempSpecialization(e.target.value)} // Update temporary state
              placeholder="e.g., Pediatrician"
            />
          </div>
          <div className="filter-group">
            <label htmlFor="hospital">Hospital</label>
            <input
              type="text"
              id="hospital"
              value={tempHospital} // Use temporary state
              onChange={(e) => setTempHospital(e.target.value)} // Update temporary state
              placeholder="e.g., AIIMS"
            />
          </div>
          <button className="btn form-btn" onClick={handleApplyFilters}>Apply Filters</button>
        </div>
        <div className="doctors-list">
          {filteredDoctors.map((doctor) => (
            <div key={doctor.email} className="doctor-card">
              <div className="doctor-card-image">
                <img
                  src={`http://localhost:3001/uploads/${doctor.image}`}
                  alt={doctor.name}
                />
              </div>
              <div className="doctor-card-details">
                <div className="doctor-details-content">
                  <h3>{doctor.name}</h3>
                  <p>
                    <strong>Specialization:</strong> {doctor.specialization}
                  </p>
                  <p>
                    <strong>Hospital:</strong> {doctor.hospitalAffiliation}
                  </p>
                  <p>
                    <strong>Experience:</strong> {doctor.experience} years
                  </p>
                </div>
                <Link to={`/doctor-public-profile/${doctor.email}`} className="btn form-btn">
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Doctors;
