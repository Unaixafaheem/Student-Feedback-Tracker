# Student Feedback Tracker

A simple MERN stack application where students can submit and view feedback comments for their class.

## Features

- ✅ **Submit Feedback** - Add feedback with your name and message
- ✅ **View All Feedback** - See all submitted feedback displayed in a clean list
- ✅ **Persistent Storage** - All feedback is stored in MongoDB database
- ✅ **Responsive Design** - Works on desktop and mobile devices
- ✅ **Real-time Updates** - Feedback list updates immediately after submission

## Tech Stack

- **Frontend**: React.js (with hooks - useState, useEffect)
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose ODM
- **Styling**: CSS3 with responsive design

## Project Structure

```
student-feedback-tracker/
├── client/                 # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js         # Main React component
│   │   ├── App.css        # Styles
│   │   ├── index.js       # Entry point
│   │   └── index.css      # Global styles
│   └── package.json
├── server/                 # Node.js Backend
│   ├── models/
│   │   └── Feedback.js    # Mongoose model
│   ├── routes/
│   │   └── feedback.js    # API routes
│   ├── server.js          # Express server
│   └── package.json
├── .gitignore
├── package.json           # Root package.json
└── README.md
```

## Prerequisites

Before running this application, make sure you have installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (local installation or MongoDB Atlas account)
- npm (comes with Node.js)

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd student-feedback-tracker
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```
   
   Or install them separately:
   ```bash
   # Root dependencies
   npm install
   
   # Server dependencies
   cd server && npm install
   
   # Client dependencies
   cd ../client && npm install
   ```

3. **Configure MongoDB**
   
   The application connects to MongoDB at `mongodb://localhost:27017/student_feedback` by default.
   
   To use MongoDB Atlas or a different connection string, create a `.env` file in the `server` folder:
   ```
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   ```

## Running the Application

### Option 1: Run Both Client and Server Together
```bash
npm run dev
```

### Option 2: Run Separately

**Start the Backend Server:**
```bash
cd server
npm start
```
Server will run at: `http://localhost:5000`

**Start the Frontend (in a new terminal):**
```bash
cd client
npm start
```
Client will run at: `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/feedback` | Retrieve all feedback |
| POST | `/api/feedback` | Submit new feedback |

### Request Body for POST
```json
{
  "name": "Student Name",
  "message": "Feedback message here"
}
```

### Response Format
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Student Name",
    "message": "Feedback message",
    "createdAt": "2025-12-30T..."
  }
}
```

## Screenshots

The application features:
- Clean, professional header with app title
- User-friendly form with name and message fields
- Submit button with loading state
- Success/error message display
- Feedback cards showing all submissions
- Responsive design for mobile devices

## Development Notes

### React Hooks Used
- `useState` - Managing form inputs, feedback list, loading, and error states
- `useEffect` - Fetching feedback on component mount

### Backend Middleware
- `express.json()` - Parse JSON request bodies
- `cors` - Enable Cross-Origin Resource Sharing

### Error Handling
- Frontend displays user-friendly error messages
- Backend uses try-catch blocks for database operations
- Validation for required fields (name and message)

## Deployment to GitHub

1. Create a new repository on GitHub
2. Initialize git and push:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Student Feedback Tracker"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

## License

ISC License

---

Built with ❤️ using the MERN Stack

