import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Form.css';

const RegisterDoctor = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    gender: '',
    age: '',
    qualification: '',
    specialization: '',
    experience: '',
    hospitalAffiliation: '',
    password: ''
  });
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }
    if (image) {
      data.append('image', image);
    }

    try {
      const response = await fetch('http://localhost:3001/api/doctors/register', {
        method: 'POST',
        body: data
      });

      if (response.ok) {
        alert('Registration successful!');
        navigate('/login-doctor');
      } else {
        const result = await response.json();
        alert(result.message);
      }
    } catch (error) {
      console.error('Error during registration:', error);
      alert('An error occurred during registration.');
    }
  };

  return (
    <div className="form-container">
      <h2>Register as Doctor</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" value={formData.name} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" value={formData.email} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="gender">Gender</label>
          <select id="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input type="number" id="age" value={formData.age} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="qualification">Qualification</label>
          <input type="text" id="qualification" value={formData.qualification} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="specialization">Specialization</label>
          <input type="text" id="specialization" value={formData.specialization} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="experience">Experience (Years)</label>
          <input type="number" id="experience" value={formData.experience} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="hospitalAffiliation">Hospital Affiliation</label>
          <input type="text" id="hospitalAffiliation" value={formData.hospitalAffiliation} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" value={formData.password} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="image">Profile Image</label>
          <input type="file" id="image" name="image" onChange={handleFileChange} />
        </div>
        <button type="submit" className="btn form-btn">Register</button>
      </form>
    </div>
  );
};

export default RegisterDoctor;
