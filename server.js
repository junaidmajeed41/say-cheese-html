
const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// Data file
const usersFile = path.join(__dirname, 'data', 'users.json');

// Gmail SMTP setup (update these with secure values via environment variables ideally)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'yourgmail@gmail.com',
        pass: 'yourapppassword'
    }
});

// Helper: Load users
function loadUsers() {
    if (!fs.existsSync(usersFile)) return [];
    return JSON.parse(fs.readFileSync(usersFile, 'utf-8'));
}

// Helper: Save users
function saveUsers(users) {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// Login route
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const users = loadUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        res.json({ success: true, user });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

// Register new employee
app.post('/api/register', (req, res) => {
    const users = loadUsers();
    const { name, email, phone, position, wage, password } = req.body;
    const newUser = {
        id: 'EMP' + String(users.length + 1).padStart(3, '0'),
        username: email,
        name,
        email,
        phone,
        position,
        wage,
        password
    };
    users.push(newUser);
    saveUsers(users);
    res.json({ success: true, user: newUser });
});

// Forgot password
app.post('/api/forgot-password', (req, res) => {
    const { email } = req.body;
    const users = loadUsers();
    const user = users.find(u => u.email === email);
    if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }

    const resetLink = `http://localhost:${PORT}/reset-password?email=${encodeURIComponent(email)}`;

    transporter.sendMail({
        from: 'Say Cheese <yourgmail@gmail.com>',
        to: email,
        subject: 'Password Reset Link - Say Cheese System',
        html: `<p>Hello ${user.name},</p><p>Click the link below to reset your password:</p><a href="${resetLink}">${resetLink}</a>`
    }, (err, info) => {
        if (err) {
            console.error('Error sending email:', err);
            return res.status(500).json({ success: false, message: 'Failed to send email' });
        }
        res.json({ success: true, message: 'Reset email sent' });
    });
});

// Reset password
app.post('/api/reset-password', (req, res) => {
    const { email, newPassword } = req.body;
    const users = loadUsers();
    const userIndex = users.findIndex(u => u.email === email);
    if (userIndex === -1) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }
    users[userIndex].password = newPassword;
    saveUsers(users);
    res.json({ success: true, message: 'Password updated' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
