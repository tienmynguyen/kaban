# TaskFlow - Project Management Application

A modern project management application built with Next.js frontend and Node.js backend.

## Features

- **Dashboard**: Overview of tasks, projects, and statistics
- **Profile Management**: Edit profile information and upload avatar
- **Authentication**: User registration and login
- **Responsive Design**: Modern UI with Tailwind CSS
- **Real-time Updates**: Profile changes are reflected immediately

## Project Structure

```
kaban/
├── backend/          # Node.js + Express + Prisma backend
├── frontend/         # Next.js + TypeScript frontend
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- MySQL database
- npm or yarn

## Setup Instructions

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Set up environment variables
# Create a .env file with the following variables:
# DATABASE_URL="mysql://username:password@localhost:3306/taskflow"
# JWT_SECRET="your-secret-key"

# Run database migrations
npx prisma migrate dev

# Start the development server
npm run dev
```

The backend will run on `http://localhost:3001`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Set up environment variables
# Create a .env.local file with:
# NEXT_PUBLIC_API_URL=http://localhost:3001

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### User Management
- `GET /users/:id` - Get user profile
- `PUT /users/:id` - Update user profile

## Features Implemented

### Dashboard Page
- Statistics cards showing task completion rates
- Recent tasks list with status indicators
- Projects overview with progress bars
- Responsive grid layout

### Profile Page
- User information display
- Profile editing form
- Avatar upload with preview
- Statistics and activity overview
- Tabbed interface (Overview, Activity, Settings)

### Profile Edit Form
- Form validation
- Image upload with preview
- Real-time updates
- Error handling

### Avatar Upload
- File type validation (images only)
- File size validation (max 5MB)
- Base64 encoding for MVP
- Preview functionality
- Remove avatar option

## Technologies Used

### Frontend
- Next.js 14
- TypeScript
- Tailwind CSS
- Lucide React (icons)
- React Context (state management)

### Backend
- Node.js
- Express.js
- Prisma (ORM)
- MySQL
- JWT authentication
- bcrypt (password hashing)

## Development Notes

### Avatar Storage
For the MVP, avatars are stored as base64 strings in the database. In production, consider using:
- AWS S3
- Cloudinary
- Firebase Storage
- Other cloud storage solutions

### Environment Variables
Make sure to set up the following environment variables in the backend:

```env
DATABASE_URL="mysql://username:password@localhost:3306/taskflow"
JWT_SECRET="your-secret-key"
```

### Database Schema
The application uses the following main table:

```sql
CREATE TABLE Users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  image VARCHAR(255),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Running the Application

1. Start the backend server first
2. Start the frontend development server
3. Navigate to `http://localhost:3000`
4. Register a new account or login
5. Explore the dashboard and profile features

## Troubleshooting

### Common Issues

1. **Database Connection**: Ensure MySQL is running and the connection string is correct
2. **Port Conflicts**: Make sure ports 3000 and 3001 are available
3. **Dependencies**: Run `npm install` in both frontend and backend directories
4. **TypeScript Errors**: Ensure all dependencies are properly installed

### Development Commands

```bash
# Backend
npm run dev          # Start development server
npm run build        # Build for production
npx prisma studio    # Open Prisma Studio

# Frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Run ESLint
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License. 