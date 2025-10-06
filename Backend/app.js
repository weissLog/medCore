const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const { notFound, errorHandler } = require('./src/middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
require('./config/db');

// Routes
app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api/patients', require('./src/routes/patient.routes'));
app.use('/api/staffs', require('./src/routes/staff.routes'));
app.use('/api/appointments', require('./src/routes/appointment.routes'));
app.use('/api/billings', require('./src/routes/billing.routes'));
app.use('/api/inventories', require('./src/routes/inventory.routes'));
app.use('/api/medicalRecords', require('./src/routes/medicalRecord.routes'));
// Add other routes here...

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

module.exports = app;