# Perfect Insulation Website

A modern, responsive website for Perfect Insulation with a comprehensive admin panel for content management.

## Features

### Public Website
- **Responsive Design**: Modern, mobile-first design using Tailwind CSS
- **Project Showcase**: Display completed insulation projects with images and details
- **Service Information**: Detailed information about hot/cold insulation and cladding services
- **Contact Form**: User-friendly contact form with floating labels and validation
- **About Section**: Company information and why choose us
- **Professional UI**: Clean, industrial-themed design with smooth animations

### Admin Panel
- **Secure Login**: Minimal login form with floating labels and glassy background
- **Dashboard**: Overview with statistics and quick actions
- **Project Management**: Add, edit, and remove project showcase cards
- **Contact Management**: View and respond to user inquiries
- **Content Management**: Edit website content sections (hero, about, services, contact)
- **Message System**: Email response functionality for customer inquiries

### Backend API
- **Node.js Express Server**: RESTful API with proper authentication
- **Project CRUD**: Full project management capabilities
- **Contact Form Handling**: Process and store user submissions
- **Content Management**: Dynamic content updates
- **Security Features**: Rate limiting, CORS, input validation
- **File Upload**: Support for project images

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **React Router** for navigation
- **React Hook Form** for form handling
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **CORS** for cross-origin requests
- **Helmet** for security headers
- **Rate Limiting** for API protection
- **Multer** for file uploads
- **Nodemailer** for email functionality

## Quick Start

### Frontend Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

### Backend Setup

1. **Navigate to Backend Directory**
   ```bash
   cd backend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Start Development Server**
   ```bash
npm run dev
```

## Admin Panel Access

### Demo Credentials
- **Username**: `admin`
- **Password**: `admin123`

### Access URL
- **Login**: `http://localhost:5173/admin/login`
- **Dashboard**: `http://localhost:5173/admin/dashboard`

⚠️ **Important**: Change these credentials in production!

## Project Structure

```
perfect-insulation-web/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── Navigation.tsx  # Main navigation
│   │   ├── Footer.tsx      # Footer component
│   │   └── AdminLayout.tsx # Admin panel layout
│   ├── pages/              # Page components
│   │   ├── Index.tsx       # Homepage
│   │   ├── About.tsx       # About page
│   │   ├── Services.tsx    # Services page
│   │   ├── Projects.tsx    # Projects page
│   │   ├── Contact.tsx     # Contact page
│   │   ├── AdminLogin.tsx  # Admin login
│   │   └── admin/          # Admin pages
│   │       ├── Dashboard.tsx
│   │       ├── Projects.tsx
│   │       ├── Messages.tsx
│   │       └── Content.tsx
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   └── App.tsx             # Main app component
├── backend/                # Node.js Express API
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   ├── env.example         # Environment template
│   └── README.md           # Backend documentation
├── public/                 # Static assets
├── package.json            # Frontend dependencies
└── README.md              # This file
```

## Admin Panel Features

### Dashboard
- **Statistics Overview**: Total projects, new messages, website views
- **Quick Actions**: Add projects, view messages, edit content
- **Recent Activity**: Latest updates and submissions
- **Recent Messages**: Latest contact form submissions

### Project Management
- **Add Projects**: Create new project showcase with multiple images
- **Edit Projects**: Update project details, images, and descriptions
- **Delete Projects**: Remove projects from showcase
- **Project Types**: Categorize projects (Medical, Power Generation, etc.)

### Contact Management
- **View Messages**: See all contact form submissions
- **Message Status**: Track unread, read, and replied messages
- **Reply System**: Respond to customers via email
- **Search & Filter**: Find specific messages quickly
- **Delete Messages**: Remove old or spam messages

### Content Management
- **Hero Section**: Edit main title, subtitle, and description
- **About Section**: Update company information and features
- **Services**: Manage service offerings and descriptions
- **Contact Info**: Update phone, email, address, and hours

## API Endpoints

### Public Endpoints
- `GET /api/projects` - Get all projects
- `GET /api/content` - Get website content
- `POST /api/contact` - Submit contact form
- `GET /api/health` - Server health check

### Admin Endpoints (Authentication Required)
- `POST /api/admin/login` - Admin authentication
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `GET /api/messages` - Get all messages
- `PUT /api/messages/:id` - Update message status
- `DELETE /api/messages/:id` - Delete message
- `PUT /api/content/:section` - Update content
- `GET /api/admin/stats` - Dashboard statistics

## Development

### Adding New Features

1. **Frontend Components**
   - Create components in `src/components/`
   - Add pages in `src/pages/`
   - Update routing in `src/App.tsx`

2. **Backend API**
   - Add routes in `backend/server.js`
   - Use `authenticateAdmin` middleware for protected routes
   - Follow existing error handling patterns

3. **Styling**
   - Use Tailwind CSS classes
   - Follow existing design patterns
   - Use shadcn/ui components when possible

### Code Style

- **TypeScript**: Use proper types and interfaces
- **React**: Use functional components with hooks
- **CSS**: Use Tailwind CSS utility classes
- **JavaScript**: Use ES6+ features
- **Error Handling**: Always include try-catch blocks

## Deployment

### Frontend
1. Build the project: `npm run build`
2. Deploy the `dist/` folder to your hosting service
3. Configure environment variables for API endpoints

### Backend
1. Set up environment variables
2. Install dependencies: `npm install --production`
3. Start the server: `npm start`
4. Use PM2 or similar for process management

### Production Considerations
- Use HTTPS for all communications
- Set up proper CORS origins
- Implement proper JWT authentication
- Use a production database (MongoDB, PostgreSQL)
- Set up cloud storage for file uploads
- Configure email service for notifications
- Set up monitoring and logging

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support and questions, please contact the development team or create an issue in the repository.
