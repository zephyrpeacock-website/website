# Elevar Equity AIF Disclosures

A modern React application for displaying Alternative Investment Fund (AIF) disclosures for Elevar Equity.

## 🚀 Features

- **React Frontend**: Modern, responsive UI with React Router for navigation
- **Node.js Backend**: Express server for serving the React app and API endpoints
- **Responsive Design**: Mobile-friendly design with minimal aesthetic
- **Multiple Pages**: Home page with AIF scheme details pages
- **Contact Information**: Direct contact links

## 📁 Project Structure

```
elevar-equity/
├── client/                 # React frontend
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Home.js
│   │   │   ├── ElevarIivAif.js
│   │   │   └── EeFiAif.js
│   │   ├── App.js         # Main App component with routing
│   │   ├── App.css        # Custom styles
│   │   └── index.js       # React entry point
│   └── package.json       # Frontend dependencies
├── server.js              # Node.js Express server
├── package.json           # Backend dependencies
└── README.md             # This file
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. **Install backend dependencies:**
   ```bash
   npm install
   ```

2. **Install frontend dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Build the React app:**
   ```bash
   cd client
   npm run build
   cd ..
   ```

## 🚀 Running the Application

### Production Mode (Recommended)
```bash
npm start
```
This will start the Node.js server on port 3000.

### Development Mode
```bash
npm run dev
```
This will run both the React development server and Node.js server concurrently.

## 🌐 Access the Application

- **Main Application**: http://localhost:3001
- **API Health Check**: http://localhost:3000/api/health

## 📱 Pages

1. **Home Page** (`/`): Main landing page with AIF scheme cards
2. **Elevar I-IV AIF** (`/elevar-i-iv-aif`): Category II AIF information
3. **EE-Fi AIF** (`/ee-fi-aif`): Category II AIF information

## 🎨 Features

- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth transitions
- **Contact Links**: Direct email contact information
- **SEBI Compliance**: Displays proper registration numbers and details
- **Navigation**: Easy navigation between different scheme pages

## 🔧 Available Scripts

- `npm start`: Start the production server
- `npm run dev`: Start development mode (both frontend and backend)
- `npm run build`: Build the React app for production
- `npm run client`: Start only the React development server
- `npm run server`: Start only the Node.js server

## 📦 Dependencies

### Backend
- Express.js: Web framework
- CORS: Cross-origin resource sharing
- Path: File path utilities

### Frontend
- React: UI library
- React Router DOM: Client-side routing
- Bootstrap: CSS framework
- Font Awesome: Icons

## 🚀 Deployment

The application is ready for deployment. The built React app is served by the Express server, making it easy to deploy to platforms like:

- Heroku
- AWS
- DigitalOcean
- Vercel
- Netlify

Simply run `npm start` in production to serve the application.

## 📞 Contact

For questions or support, contact: cco@elevarequity.com
