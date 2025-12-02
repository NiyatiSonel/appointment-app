const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const multer = require('multer');

const app = express();
const port = 3001;

// Multer storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname)
    }
});

const upload = multer({ storage: storage });

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());
app.use('/uploads', express.static('uploads'));

const dbPath = path.join(__dirname, 'db.json');

app.post('/api/patients/register', (req, res) => {
    const newPatient = req.body;

    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading from database');
        }

        const db = JSON.parse(data);

        if (!db.patients) {
            db.patients = [];
        }

        const existingPatient = db.patients.find(patient => patient.email === newPatient.email);

        if (existingPatient) {
            return res.status(400).send({ message: 'Patient with this email already exists' });
        }

        db.patients.push(newPatient);

        fs.writeFile(dbPath, JSON.stringify(db, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error writing to database');
            }

            res.status(201).send({ message: 'Patient registered successfully' });
        });
    });
});

app.post('/api/patients/login', (req, res) => {
    const { email, password } = req.body;

    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading from database');
        }

        const db = JSON.parse(data);

        if (!db.patients) {
            return res.status(401).send({ message: 'Invalid credentials' });
        }

        const patient = db.patients.find(p => p.email === email);

        if (!patient || patient.password !== password) {
            return res.status(401).send({ message: 'Invalid credentials' });
        }

        res.status(200).send({ message: 'Login successful', patient });
    });
});

app.post('/api/doctors/register', upload.single('image'), (req, res) => {
    const newDoctor = req.body;
    if (req.file) {
        newDoctor.image = req.file.filename;
    }

    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading from database');
        }

        const db = JSON.parse(data);

        if (!db.doctors) {
            db.doctors = [];
        }

        const existingDoctor = db.doctors.find(doctor => doctor.email === newDoctor.email);

        if (existingDoctor) {
            return res.status(400).send({ message: 'Doctor with this email already exists' });
        }

        db.doctors.push(newDoctor);

        fs.writeFile(dbPath, JSON.stringify(db, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error writing to database');
            }

            res.status(201).send({ message: 'Doctor registered successfully' });
        });
    });
});

app.post('/api/doctors/login', (req, res) => {
    const { email, password } = req.body;
    console.log('Received login request with email:', email, 'and password:', password);

    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading from database');
        }

        const db = JSON.parse(data);

        if (!db.doctors) {
            return res.status(401).send({ message: 'Invalid credentials' });
        }

        const doctor = db.doctors.find(d => d.email === email);

        if (!doctor || doctor.password !== password) {
            return res.status(401).send({ message: 'Invalid credentials' });
        }

        res.status(200).send({ message: 'Login successful', doctor });
    });
});

app.get('/api/doctors', (req, res) => {
    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading from database');
        }

        const db = JSON.parse(data);
        res.status(200).json(db.doctors);
    });
});

app.get('/api/doctors/:email', (req, res) => {
    const doctorEmail = req.params.email;

    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading from database');
        }

        const db = JSON.parse(data);
        const doctor = db.doctors.find(d => d.email === doctorEmail);

        if (doctor) {
            res.status(200).json(doctor);
        } else {
            res.status(404).send({ message: 'Doctor not found' });
        }
    });
});

// GET appointments for a specific patient
app.get('/api/patients/:email/appointments', (req, res) => {
    const patientEmail = req.params.email;
    const showHistory = req.query.history === 'true'; // Check for history query parameter

    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading from database');
        }

        const db = JSON.parse(data);
        if (!db.appointments) {
            return res.status(200).json([]);
        }

        let patientAppointments = db.appointments.filter(
            appt => appt.patientEmail === patientEmail
        );

        if (!showHistory) {
            // Filter to show only upcoming appointments if history is not requested
            patientAppointments = patientAppointments.filter(
                appt => new Date(appt.date) >= new Date()
            );
        }
        res.status(200).json(patientAppointments);
    });
});

// DELETE an appointment
app.delete('/api/appointments/:id', (req, res) => {
    const appointmentId = parseInt(req.params.id);

    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading from database');
        }

        const db = JSON.parse(data);
        if (!db.appointments) {
            return res.status(404).send({ message: 'Appointment not found' });
        }

        const initialLength = db.appointments.length;
        db.appointments = db.appointments.filter(appt => appt.id !== appointmentId);

        if (db.appointments.length === initialLength) {
            return res.status(404).send({ message: 'Appointment not found' });
        }

        fs.writeFile(dbPath, JSON.stringify(db, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error writing to database');
            }
            res.status(200).send({ message: 'Appointment cancelled successfully' });
        });
    });
});

// Default available time slots for a doctor (can be customized)
const defaultTimeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];

// GET available time slots for a specific doctor on a given date
app.get('/api/doctors/:email/availability', (req, res) => {
    const doctorEmail = req.params.email;
    const date = req.query.date; // Date in YYYY-MM-DD format

    if (!date) {
        return res.status(400).send({ message: 'Date parameter is required.' });
    }

    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading from database');
        }

        const db = JSON.parse(data);
        const bookedAppointments = db.appointments
            ? db.appointments.filter(
                  appt => appt.doctorEmail === doctorEmail && appt.date === date
              )
            : [];

        const bookedTimes = bookedAppointments.map(appt => appt.time);
        const availableSlots = defaultTimeSlots.filter(
            slot => !bookedTimes.includes(slot)
        );

        res.status(200).json({ availableSlots });
    });
});

// POST to book a new appointment
app.post('/api/appointments/book', (req, res) => {
    const { patientEmail, doctorEmail, doctorName, speciality, date, time } = req.body;

    if (!patientEmail || !doctorEmail || !date || !time || !doctorName || !speciality) {
        return res.status(400).send({ message: 'Missing required appointment details.' });
    }

    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading from database');
        }

        const db = JSON.parse(data);
        if (!db.appointments) {
            db.appointments = [];
        }

        // Check if the slot is already booked for this doctor and time
        const isSlotBooked = db.appointments.some(
            appt => appt.doctorEmail === doctorEmail && appt.date === date && appt.time === time
        );

        if (isSlotBooked) {
            return res.status(409).send({ message: 'This time slot is already booked. Please choose another.' });
        }

        // Generate a new unique ID for the appointment
        const newAppointmentId = db.appointments.length > 0
            ? Math.max(...db.appointments.map(appt => appt.id)) + 1
            : 1;

        const newAppointment = {
            id: newAppointmentId,
            patientEmail,
            doctorEmail,
            doctorName,
            speciality,
            date,
            time
        };

        db.appointments.push(newAppointment);

        fs.writeFile(dbPath, JSON.stringify(db, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error writing to database');
            }
            res.status(201).send({ message: 'Appointment booked successfully!', appointment: newAppointment });
        });
    });
});

// GET appointments for a specific doctor
app.get('/api/doctors/:email/appointments', (req, res) => {
    const doctorEmail = req.params.email;

    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading from database');
        }

        const db = JSON.parse(data);
        if (!db.appointments) {
            return res.status(200).json([]);
        }

        const doctorAppointments = db.appointments.filter(
            appt => appt.doctorEmail === doctorEmail && new Date(appt.date) >= new Date() // Only upcoming appointments
        );
        res.status(200).json(doctorAppointments);
    });
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});

