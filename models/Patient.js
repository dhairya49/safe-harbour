const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor',
        required: true
    },
    disease: {
        type: String,
        required: true
    },
    medicines: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
});

const patientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    reports: [reportSchema]
}, {
    timestamps: true
});

const Patient = mongoose.model('Patient', patientSchema);
module.exports = Patient;