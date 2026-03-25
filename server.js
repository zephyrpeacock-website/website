const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the React app build directory
app.use(express.static(path.join(__dirname, 'client/build')));

// API routes
app.get('/api/health', (req, res) => {
  res.json({ message: 'Zephyr Peacock API is running!', status: 'OK' });
});

// Catch all handler: send back React's index.html file for any non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📱 React app available at: http://localhost:${PORT}`);
  console.log(`🔗 API health check: http://localhost:${PORT}/api/health`);
});
