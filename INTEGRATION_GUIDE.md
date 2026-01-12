# Year Plan Application - Frontend & Backend Integration Guide

## Overview
This is a full-stack Year Plan application with:
- **Backend**: Spring Boot REST API
- **Frontend**: React application
- **Database**: MySQL

## Project Structure

```
project-root/
├── src/                          # Backend (Spring Boot)
│   ├── main/java/com/yearplan/demo/
│   │   ├── controller/          # REST endpoints
│   │   ├── entity/              # Database models
│   │   ├── repository/          # Database access
│   │   └── service/             # Business logic
│   └── main/resources/
│       └── application.properties # Spring Boot config
├── frontend/todo-app/            # Frontend (React)
│   ├── src/
│   │   ├── App.js              # Main component
│   │   ├── apiService.js       # API calls
│   │   ├── App.css             # Styling
│   │   └── firebase.js         # Firebase config (optional)
│   └── package.json
├── pom.xml                       # Maven configuration
└── README.md
```

## Backend Setup

### Prerequisites
- Java 11+
- Maven 3.6+
- MySQL 5.7+

### Configuration

1. **Database Setup**
   ```sql
   CREATE DATABASE yearplandb;
   ```

2. **Update `application.properties`**
   Located at `src/main/resources/application.properties`
   ```properties
   server.port=8080
   spring.datasource.url=jdbc:mysql://localhost:3306/yearplandb?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
   spring.datasource.username=root
   spring.datasource.password=YOUR_PASSWORD
   spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
   spring.jpa.hibernate.ddl-auto=update
   spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
   spring.jpa.show-sql=true
   ```

3. **Build & Run Backend**
   ```bash
   # Navigate to project root
   cd e:\demo

   # Build with Maven
   mvn clean install

   # Run the application
   mvn spring-boot:run
   ```
   The backend will start on `http://localhost:8080`

### Available APIs

#### GET All Plans
```
GET http://localhost:8080/api/yearplan
```

#### GET Plan by ID
```
GET http://localhost:8080/api/yearplan/{id}
```

#### CREATE Plan
```
POST http://localhost:8080/api/yearplan
Content-Type: application/json

{
  "goals": ["Goal 1", "Goal 2"],
  "pending": ["Task 1"],
  "achievements": ["Achievement 1"]
}
```

#### UPDATE Plan
```
PUT http://localhost:8080/api/yearplan/{id}
Content-Type: application/json

{
  "goals": ["Updated Goal 1"],
  "pending": ["Updated Task 1"],
  "achievements": ["Updated Achievement 1"]
}
```

#### DELETE Plan
```
DELETE http://localhost:8080/api/yearplan/{id}
```

## Frontend Setup

### Prerequisites
- Node.js 14+
- npm 6+

### Installation

1. **Install Dependencies**
   ```bash
   cd frontend/todo-app
   npm install
   ```

2. **API Service Configuration**
   The frontend uses `apiService.js` to communicate with the backend.
   
   Default API URL: `http://localhost:8080/api`
   
   To change it, edit `src/apiService.js`:
   ```javascript
   const API_BASE_URL = "http://localhost:8080/api";
   ```

3. **Start Development Server**
   ```bash
   npm start
   ```
   The application will open at `http://localhost:3000`

## Features

### Year Plan Manager
- **Goals Tab**: Add and manage your yearly goals
- **Pending Tab**: Track tasks that are in progress
- **Achievements Tab**: View completed goals and achievements

### Actions
- **Add Items**: Add new goals, tasks, or achievements
- **Move Items**: Move items between tabs (Mark as pending, Mark as achieved)
- **Delete Items**: Remove items from any tab

## Integration Flow

```
┌─────────────────────┐
│   React Frontend    │
│   (Port 3000)       │
└──────────┬──────────┘
           │ HTTP Requests
           ↓
┌─────────────────────┐
│  Spring Boot API    │
│   (Port 8080)       │
└──────────┬──────────┘
           │ SQL Queries
           ↓
┌─────────────────────┐
│     MySQL DB        │
│   (yearplandb)      │
└─────────────────────┘
```

## CORS Configuration

The backend is configured to accept requests from `http://localhost:3000`:

```java
@CrossOrigin(origins = "http://localhost:3000")
```

To allow other origins, modify `YearPlanController.java`:
```java
@CrossOrigin(origins = {"http://localhost:3000", "http://your-domain.com"})
```

## Development Workflow

### During Development
1. **Terminal 1 - Start Backend**
   ```bash
   cd e:\demo
   mvn spring-boot:run
   ```

2. **Terminal 2 - Start Frontend**
   ```bash
   cd e:\demo\frontend\todo-app
   npm start
   ```

3. **Access Application**
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:8080/api/yearplan`

### Testing the Integration
1. Open `http://localhost:3000` in your browser
2. Add goals, pending tasks, and mark achievements
3. Refresh the page - data persists in MySQL
4. Check browser console (F12) for API call logs

## Troubleshooting

### CORS Error in Browser Console
```
Access to XMLHttpRequest at 'http://localhost:8080/api/yearplan' 
from origin 'http://localhost:3000' has been blocked
```
**Solution**: Ensure the backend is running and CORS is properly configured

### Database Connection Error
```
java.sql.SQLNonTransientConnectionException: Cannot get a connection
```
**Solution**: 
- Verify MySQL is running
- Check credentials in `application.properties`
- Ensure `yearplandb` database exists

### Frontend Cannot Find Backend
- Verify backend is running on `http://localhost:8080`
- Check `apiService.js` for correct API URL
- Check browser Network tab to see actual requests

### Port Already in Use
**For Port 8080 (Backend)**:
```bash
# Change in application.properties
server.port=8081
```

**For Port 3000 (Frontend)**:
```bash
# Set environment variable
set PORT=3001
npm start
```

## Production Deployment

### Build Frontend for Production
```bash
cd frontend/todo-app
npm run build
```
This creates an optimized build in the `build/` folder.

### Serve Frontend with Backend
Copy the built files to Spring Boot's static folder:
```bash
cp -r frontend/todo-app/build/* src/main/resources/static/
```

### Production Configuration
1. Update `apiService.js` with production server URL
2. Update database credentials
3. Build and deploy JAR file

## API Response Examples

### Create Plan Response
```json
{
  "id": 1,
  "goals": ["Goal 1", "Goal 2"],
  "pending": ["Task 1"],
  "achievements": ["Achievement 1"]
}
```

### Error Response
```json
{
  "error": "Plan not found",
  "status": 404
}
```

## Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [REST API Best Practices](https://restfulapi.net/)

## Support
For issues or questions, check:
1. Browser console (F12) for frontend errors
2. Backend logs in terminal for server errors
3. MySQL logs for database issues
