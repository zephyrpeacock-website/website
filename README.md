# Zephyr Peacock — Alternative Investment Funds

A React + Node.js application for displaying Alternative Investment Fund (AIF) disclosures for Zephyr Peacock.

## Features

- **React frontend** with React Router
- **Express backend** serving the built app and health API
- **Responsive design** with WCAG-oriented contrast and focus styles
- **Three AIF schemes**: ZP India Master Trust (Category I), ZP Alternative Investment Trust, ZP Alternative Investment Trust II (Category II)

## Project structure

```
├── client/                 # React frontend (Create React App)
│   ├── public/
│   │   ├── img/             # Logo (ZP logo.jpg)
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── robots.txt
│   └── src/
│       ├── components/      # Home.js, AifDetail.js
│       ├── data/            # funds.js (AIF data)
│       ├── App.js
│       ├── App.css
│       └── index.js
├── server.js                # Express server
└── package.json
```

## Setup

1. **Install dependencies**
   ```bash
   npm install
   npm run install-client
   ```

2. **Build the React app**
   ```bash
   npm run build
   ```

3. **Run production server**
   ```bash
   npm start
   ```
   Server runs on `http://localhost:3001` (or `PORT` env).

## Scripts

- `npm start` — Run production server
- `npm run dev` — Run Express + React dev server concurrently
- `npm run build` — Build client for production
- `npm run server` — Run server with nodemon
- `npm run client` — Run React dev server only

## Pages

- **Home** (`/`) — About Zephyr Peacock and links to each AIF
- **AIF detail** — `/zp-india-master-trust`, `/zp-alternative-investment-trust`, `/zp-alternative-investment-trust-ii`

## License

MIT
