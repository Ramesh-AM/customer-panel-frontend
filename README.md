# Customer Panel Frontend

Frontend application for Customer Management built using React JS and Bootstrap.

---

# Technologies Used

- React JS
- Axios
- Bootstrap 5

---

# Features

- Add Customer
- View Customer List
- Delete Customer
- Responsive Bootstrap UI
- REST API Integration

---

# Project Structure

```bash
frontend/
│
├── public/
│
├── src/
│   ├── App.js
│   ├── index.js
│
├── package.json
├── README.md
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/Ramesh-AM/customer-panel-frontend.git
```

---

# Navigate to Project Folder

```bash
cd customer-panel-frontend
```

---

# Install Dependencies

```bash
npm install
```

---

# Run Application

```bash
npm start
```

Application runs on:

```bash
http://localhost:3000
```

---

# Required Packages

```bash
npm install axios bootstrap
```

---

# Bootstrap Configuration

Import Bootstrap inside:

```bash
src/index.js
```

```javascript
import 'bootstrap/dist/css/bootstrap.min.css';
```

---

# Backend API

Frontend connects with backend API:

```bash
http://localhost:5000/customers
```

---

# API Endpoints Used

| Method | Endpoint | Description |
|---|---|---|
| GET | /customers | Get all customers |
| POST | /customers | Add customer |
| DELETE | /customers/:id | Delete customer |

---

# Available Scripts

## Start Development Server

```bash
npm start
```

## Create Production Build

```bash
npm run build
```

---

# Build Folder

Production build generates:

```bash
build/
```

---

# Git Ignore

Create `.gitignore` file:

```bash
node_modules/
build/
.env
```

---

# Author

Ramesh Arunachalam
