const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

//validasi input angka
function validateInput(input) {
    if (input === undefined || input === null) {
        return { valid: false, message: 'Input cannot be empty' };
    }
    const trimed = String(input).trim();
    if(trimed === '') {
        return { valid: false, message: 'Input cannot be empty' };
    }
    if (!/^\d+$/.test(input)) {
        return { valid: false, message: 'Input must be a number' };
    }
    if (!/^[1-9][0-9]*$/.test(input)) {
        return { valid: false, message: 'Input must be a positive number' };
    }
    return { valid: true, value: parseInt(trimed, 10) };
    
}


//Generate triangle
app.post('/api/triangle', (req, res) => {
    const check = validateInput(req.body.input);
    if (!check.valid) {
        return res.status(400).json({ success: false, message: check.message });
    }

    const str = String(check.value);
    const result = [];

    for (let i=0; i < str.length; i++) {
        let rowOutput = str[i];
        for (let j=0 ; j < i; j++) {
            rowOutput += '0';
        }
        result.push(rowOutput);
    }
    return res.json({success: true, data: result.join('\n')});
});

//generate Ganjil
app.post('/api/odd', (req, res) => {
    const check = validateInput(req.body.input);
    if (!check.valid) {
        return res.status(400).json({ success: false, message: check.message });
    }
    
    const str = check.value;
    const result = [];

    for (let i=0; i < str.length; i++) {
        if (i % 2 !== 0) {
            result.push(str[i]);
        }
    }
    return res.json({success: true, data: result.join(', ')});
});

//generate prima
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

app.post('/api/prime', (req, res) => {
    const check = validateInput(req.body.input);
    if (!check.valid) {
        return res.status(400).json({ success: false, message: check.message });
    }

    const str = check.value;
    const result = [];

    for (let i=0; i < str.length; i++) {
        if (isPrime(str[i])) {
            result.push(str[i]);
        }
    }
    return res.json({success: true, data: result.join(', ')});
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});