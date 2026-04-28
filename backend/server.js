const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'brandshift_secret_key_2024';

app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'booking_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

async function initDB() {
  try {
    const tempPool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
    });
    await tempPool.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'booking_db'}\`;`);
    await tempPool.end();

    await pool.query(`
      CREATE TABLE IF NOT EXISTS reservations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        lastName VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        brandName VARCHAR(255) NOT NULL,
        service VARCHAR(100) NOT NULL,
        budget VARCHAR(100),
        status ENUM('todo', 'in_progress', 'done') DEFAULT 'todo',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin', 'user') DEFAULT 'user',
        status ENUM('pending', 'accepted') DEFAULT 'pending',
        firstName VARCHAR(255),
        lastName VARCHAR(255),
        brandName VARCHAR(255),
        brandEmail VARCHAR(255),
        brandPhone VARCHAR(50),
        brandLocation VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    
    
    const [admins] = await pool.query('SELECT * FROM users WHERE email = ?', ['admin@brandshift.com']);
    if (admins.length === 0) {
      const hashedPassword = await bcrypt.hash('brandshift', 10);
      await pool.query('INSERT INTO users (email, password, role, status, firstName, lastName, brandName, brandEmail, brandPhone, brandLocation) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', ['admin@brandshift.com', hashedPassword, 'admin', 'accepted', 'Admin', 'BrandShift', 'BrandShift Agency', 'contact@brandshift.com', '+212 6 00 65 90 91', 'Meknès, Maroc']);
      console.log("✅ Compte Admin créé : admin@brandshift.com / brandshift");
    }

    console.log("✅ Base de données prête.");
  } catch (error) {
    console.error("❌ Erreur DB:", error);
  }
}
initDB();


app.post('/api/auth/register', async (req, res) => {
  const { email, password, firstName, lastName, brandName, brandEmail, brandPhone, brandLocation } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO users (email, password, firstName, lastName, brandName, brandEmail, brandPhone, brandLocation) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', 
      [email, hashedPassword, firstName, lastName, brandName, brandEmail, brandPhone, brandLocation]
    );
    res.status(201).json({ message: "Inscription réussie. En attente de validation par l'admin." });
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: "Cet email est déjà utilisé." });
  }
});



app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) return res.status(401).json({ error: "Utilisateur non trouvé." });
    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "Mot de passe incorrect." });
    if (user.status !== 'accepted') return res.status(403).json({ error: "Votre compte est en attente d'acceptation." });
    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, role: user.role, email: user.email, firstName: user.firstName, lastName: user.lastName });
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur." });
  }
});

const isAdmin = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ error: "Accès refusé." });
  try {
    const decoded = jwt.verify(authHeader, JWT_SECRET);
    if (decoded.role !== 'admin') return res.status(403).json({ error: "Accès réservé aux admins." });
    req.user = decoded;
    next();
  } catch (e) { res.status(401).json({ error: "Token invalide." }); }
};

app.get('/api/admin/users', isAdmin, async (req, res) => {
  const [users] = await pool.query('SELECT id, email, status, role FROM users WHERE role = "user"');
  res.json(users);
});

app.post('/api/admin/users/accept/:id', isAdmin, async (req, res) => {
  await pool.query('UPDATE users SET status = "accepted" WHERE id = ?', [req.params.id]);
  res.json({ message: "Utilisateur accepté." });
});

app.get('/api/admin/reservations', isAdmin, async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM reservations ORDER BY created_at DESC');
  res.json(rows);
});

app.post('/api/reservations', async (req, res) => {
  const { service, name, lastName, email, phone, brandName, budget } = req.body;
  try {
    const [result] = await pool.query('INSERT INTO reservations (name, lastName, email, phone, brandName, service, budget) VALUES (?, ?, ?, ?, ?, ?, ?)', 
      [name, lastName, email, phone, brandName, service, budget]);
    res.status(201).json({ message: 'Réservation enregistrée !', id: result.insertId });
  } catch (error) { res.status(500).json({ error: "Erreur DB." }); }
});


app.post('/api/admin/reservations/status/:id', isAdmin, async (req, res) => {
  const { status } = req.body;
  await pool.query('UPDATE reservations SET status = ? WHERE id = ?', [status, req.params.id]);
  res.json({ message: "Statut mis à jour." });
});

app.listen(port, () => console.log(`🚀 Serveur sur le port : ${port}`));
