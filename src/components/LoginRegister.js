import React, { useState } from 'react';
import Login from './Login';
import RegisterDoctor from './RegisterDoctor';
import RegisterPatient from './RegisterPatient';
import './LoginRegister.css';

const LoginRegister = () => {
    const [activeTab, setActiveTab] = useState('login');

    return (
        <div>
            <div className="tab-buttons">
                <button onClick={() => setActiveTab('login')} className={activeTab === 'login' ? 'active' : ''}>Login</button>
                <button onClick={() => setActiveTab('registerDoctor')} className={activeTab === 'registerDoctor' ? 'active' : ''}>Register as Doctor</button>
                <button onClick={() => setActiveTab('registerPatient')} className={activeTab === 'registerPatient' ? 'active' : ''}>Register as Patient</button>
            </div>
            <div className="tab-content">
                {activeTab === 'login' && <Login />}
                {activeTab === 'registerDoctor' && <RegisterDoctor />}
                {activeTab === 'registerPatient' && <RegisterPatient />}
            </div>
        </div>
    );
};

export default LoginRegister;
