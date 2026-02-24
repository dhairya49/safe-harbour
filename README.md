# Safe Harbour - Healthcare Management System

A comprehensive healthcare management platform designed to streamline patient care, appointment scheduling, medical record management, and hospital operations. Safe Harbour enables seamless communication between patients, doctors, and healthcare facilities.

## 🏥 Project Overview

Safe Harbour is a full-stack web application built with Node.js, Express, MongoDB, and Firebase. The platform provides tools for:

- **Patient Management**: Register, manage patient profiles, and medical history
- **Doctor Management**: Doctor registration, expertise tracking, and patient assignment
- **Appointment System**: Schedule and manage medical appointments
- **Medical Records**: Upload and access patient reports and medical documents
- **Hospital Operations**: Hospital registration, facility management, and KYC verification
- **NFC Check-ins**: Digital check-in system using NFC technology
- **Admin Dashboard**: Comprehensive admin panel for system management
- **Firebase Integration**: Cloud hosting and serverless functions

## 📁 Project Structure

```
safe-harbour/
├── server.js                 # Main Express server file
├── firebase.json            # Firebase hosting configuration
├── package.json             # Project dependencies
├── .gitignore              # Git ignore rules
│
├── middleware/
│   └── auth.js             # JWT authentication middleware
│
├── models/
│   ├── Doctor.js           # Doctor schema with bcrypt password hashing
│   └── Patient.js          # Patient schema with medical reports
│
├── functions/              # Firebase cloud functions
│
├── public/                 # Static files and front-end
│   ├── index.html          # Landing page
│   ├── home.html           # Home page
│   ├── login.js / login.css  # Patient/User login
│   ├── signup.js / signup.html # User registration
│   ├── doclogin.js / doclogin.html # Doctor login
│   ├── docsignin.js / docsignin.html # Doctor registration
│   ├── dashboard.js        # User dashboard
│   ├── doctordashboard.html # Doctor dashboard
│   ├── appointment.html    # Appointment booking
│   ├── profile.js / myprofile.html # User profile management
│   ├── nearbydoc.html      # Find nearby doctors
│   ├── nearbyhospital.html # Find nearby hospitals
│   ├── kyc.html            # KYC document submission
│   ├── buynfc.html         # NFC device purchase page
│   ├── contactus.html      # Contact form
│   ├── aboutus.html        # About page
│   │
│   ├── admin/
│   │   ├── admin.html      # Admin login
│   │   └── adminPanel.html # Admin dashboard
│   │
│   ├── js/
│   │   ├── main.js         # Main JavaScript file
│   │   ├── formHandler.js  # Form validation and submission
│   │   ├── contact.js      # Contact form handler
│   │   ├── doctors.js      # Doctor listing and filtering
│   │   ├── api/
│   │   │   └── userApi.js  # API endpoints handler
│   │   └── utils/
│   │       └── validation.js # Form validation utilities
│   │
│   ├── css/
│   │   └── contact.css     # Contact page styles
│   │
│   ├── uploads/
│   │   ├── profiles/       # User profile pictures
│   │   └── reports/        # Medical reports and documents
│   │
│   └── upload/
│       └── reports/        # Alternative upload location
│
├── views/                  # EJS template files
│   ├── login.ejs           # Login template
│   ├── signup.ejs          # Signup template
│   ├── h_login.ejs         # Hospital login template
│   ├── h_signup.ejs        # Hospital signup template
│   ├── h_dashboard.ejs     # Hospital dashboard
│   ├── h_profile.ejs       # Hospital profile
│   ├── h_appointments.ejs  # Hospital appointments
│   ├── h_home.ejs          # Hospital home page
│   ├── appointment.ejs     # Appointment booking
│   ├── appointment-success.ejs # Appointment confirmation
│   ├── doctors.ejs         # Doctors listings
│   ├── hospital.ejs        # Hospital details
│   ├── profile.ejs         # User profile
│   ├── profilepage.ejs     # Profile page template
│   ├── edit-profile.ejs    # Profile editing
│   ├── complaints.ejs      # Complaints management
│   ├── kycrequests.ejs     # KYC requests review
│   ├── recent-checkins.ejs # NFC checkin history
│   ├── nfc-checkins.ejs    # NFC checkin interface
│   └── admin.ejs           # Admin panel template
│
└── docs/                   # Documentation and design files
    ├── alex/               # Team member notes
    ├── dhairya/            # Design files and prototypes
    ├── rishi/              # Documentation
    ├── sidhraj/            # Flow diagrams
    └── user/               # User documentation
```

## 🔧 Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Firebase Admin SDK** - Firebase integration
- **Firebase Functions** - Serverless functions

### Authentication & Security
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **express-session** - Session management
- **connect-mongo** - MongoDB session store

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling
- **JavaScript (ES6+)** - Client-side logic
- **EJS** - Server-side templating

### Additional Libraries
- **Axios** - HTTP client
- **Multer** - File upload handling
- **GridFS** - Large file storage in MongoDB
- **Nodemailer** - Email sending
- **dotenv** - Environment variable management
- **CORS** - Cross-origin resource sharing
- **Body Parser** - Request parsing
- **Cookie Parser** - Cookie handling

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB instance
- Firebase account (for hosting/functions)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd safe-harbour
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the project root:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>
   JWT_SECRET=your_secret_key_here
   NODE_ENV=development
   FIREBASE_API_KEY=your_firebase_api_key
   FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   FIREBASE_PROJECT_ID=your_firebase_project_id
   FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will run on `http://localhost:3000`

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Deploy to Firebase**
   ```bash
   firebase deploy
   ```

## 📚 Key Features

### User Management
- Patient registration and login
- Doctor registration and profile management
- Hospital/Facility registration
- User profile customization
- Password security with bcrypt hashing

### Medical Management
- Create and manage medical reports
- Upload medical documents and test results
- Access medical history
- Disease and medicine tracking
- Patient-Doctor relationship management

### Appointment System
- Schedule appointments with doctors
- Appointment confirmation and notifications
- Appointment history and management
- Doctor availability tracking

### Hospital Features
- Hospital profile and facility information
- Doctor management within hospital
- Hospital dashboard for operations
- Nearby hospital discovery

### NFC Technology
- NFC-based check-in system
- Check-in history tracking
- Digital record keeping

### Admin Features
- Admin authentication and authorization
- System monitoring
- User and hospital management
- KYC verification and requests
- Complaint management

## 🔐 Authentication & Authorization

The application uses JWT-based authentication:

1. **Doctor/User Login**: Credentials verified against MongoDB
2. **Token Generation**: JWT token issued upon successful login
3. **Protected Routes**: Auth middleware validates tokens on protected endpoints
4. **Session Management**: User sessions stored in MongoDB for persistence
5. **Role-Based Access**: Different access levels for patients, doctors, hospitals, and admins

## 📝 Database Models

### Doctor
```javascript
{
  firstName: String,
  lastName: String,
  email: String (unique),
  phoneNumber: String,
  expertise: String,
  password: String (hashed),
  patients: [ObjectId],
  timestamps: true
}
```

### Patient
```javascript
{
  name: String,
  reports: [{
    doctorId: ObjectId,
    disease: String,
    medicines: String,
    date: Date
  }],
  timestamps: true
}
```

## 🛠️ Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon (auto-reload)
- `npm test` - Run tests (not yet configured)
- `npm run build` - Build the application

## 📞 API Endpoints (Overview)

The application provides endpoints for:
- User authentication (login/signup)
- Doctor management
- Patient management
- Appointment booking
- Medical record upload/retrieval
- Hospital operations
- Admin operations

## 🐛 Known Issues & TODO

- Test suite not configured
- Build script needs implementation
- Type annotations can be improved

## 👥 Contributors

- Dhairya
- Rishi
- Sidhraj
- Tejgohil
- Alex

## 📄 License

ISC License

## 📧 Contact & Support

For support or inquiries, please use the contact form in the application or reach out through the provided contact channels.

---

**Safe Harbour** - Making healthcare accessible and secure for everyone.
