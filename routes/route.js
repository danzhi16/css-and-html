
const express = require('express');
const path = require('path');

const router = express.Router();

router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

router.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (weight <= 0 || height <= 0 || isNaN(weight) || isNaN(height)) {
        return res.status(400).send('Invalid input');
    }

    const bmi = (weight / (height * height)).toFixed(2);

    let category = '';
    let color = '';
    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'yellow';
    } else if (bmi < 24.9) {
        category = 'Normal weight';
        color = 'green';
    } else if (bmi < 29.9) {
        category = 'Overweight';
        color = 'red';
    } else {
        category = 'Obese';
        color = '#8B0000'; 
    }

    res.send(`
        <h1>Your BMI: ${bmi}</h1>
        <h2 style="color: ${color};">Category: ${category}</h2>
        <a href="/">Go back</a>
    `);
});

module.exports = router;
