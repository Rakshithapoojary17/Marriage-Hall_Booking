 # HallBook – Marriage Hall Booking Management System

## 1. Project Overview

HallBook is a web-based Marriage Hall Booking Management System developed using Java and Spring Boot. It helps manage marriage hall reservations by providing facilities to add, view, update and delete booking records.

The application includes a dashboard, booking status tracking, search and filtering options, and report generation. It focuses on marriage halls in the Udupi and Mangaluru regions.

## 2. Key Features

- Dashboard displaying booking summary information.
- Add new marriage hall booking records.
- Automatic booking ID generation.
- Select marriage halls using a dropdown list.
- Customer name validation using JavaScript event listeners.
- View all booking records in a structured table.
- Edit and update existing booking details.
- Delete booking records with confirmation.
- Booking status management: Confirmed, Pending and Cancelled.
- Search and filter booking records.
- Generate reports based on event date range, minimum hall capacity and booking status.
- Client-side and server-side validation.
- Responsive user interface using Bootstrap 5.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| UI Framework | Bootstrap 5 |
| Backend | Java, Spring Boot |
| Persistence | Spring Data JPA, Hibernate |
| Database | MySQL |
| Build Tool | Maven |
| IDE | Eclipse IDE |
| Version Control | Git and GitHub |

## 4. System Architecture

The application follows a layered Spring Boot architecture.

1. **Controller Layer:** Handles HTTP requests and REST API endpoints.
2. **Service Layer:** Contains business logic and booking operations.
3. **Repository Layer:** Performs database operations using Spring Data JPA.
4. **Entity Layer:** Represents marriage hall booking records in the database.

The frontend communicates with the backend through REST APIs using JavaScript Fetch API.

## 5. Database and Environment Setup

### Database Details

- Database Name: `marriage_hall_db`
- Database: MySQL
- Username: `root` (default configuration)
- Password: Configured using the `DB_PASSWORD` environment variable.

### Step 1: Create the Database

Open MySQL and execute:

```sql
CREATE DATABASE marriage_hall_db;
```

### Step 2: Configure Environment Variables

The application supports the following environment variables:

| Variable | Description |
|---|---|
| `DB_URL` | MySQL database connection URL |
| `DB_USERNAME` | MySQL username |
| `DB_PASSWORD` | MySQL password |
| `PORT` | Application server port |

Example configuration:

```text
DB_URL=jdbc:mysql://localhost:3306/marriage_hall_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata

DB_USERNAME=root

DB_PASSWORD=your_mysql_password

PORT=8080
```

Replace `your_mysql_password` with your actual MySQL password. Never upload your actual password to GitHub.

### Step 3: Application Configuration

Database configuration is maintained in:

`src/main/resources/application.properties`

The application uses Spring Data JPA and Hibernate for database connectivity and entity management.

## 6. How to Run the Project

### Requirements

- Java Development Kit (JDK) compatible with the project.
- Eclipse IDE with Spring Tools.
- Maven.
- MySQL Server.
- Git.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Rakshithapoojary17/Marriage-Hall_Booking.git
```

### Step 2: Import into Eclipse

1. Open Eclipse IDE.
2. Select **File → Import**.
3. Choose **Maven → Existing Maven Projects**.
4. Browse to the cloned project folder.
5. Select the `pom.xml` file.
6. Click **Finish**.

### Step 3: Configure MySQL

Make sure MySQL Server is running and the database configuration is correct.

Set the required environment variables before starting the application.

### Step 4: Run the Application

1. Locate the main Spring Boot application class.
2. Right-click the file.
3. Select **Run As → Spring Boot App**.
4. Wait for the application to start.

### Step 5: Open the Application

Open your browser and visit:

`http://localhost:8080`

## 7. API Endpoints

**Base URL:** `/api/v1/hall-bookings`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/hall-bookings` | Retrieve all booking records |
| GET | `/api/v1/hall-bookings/{id}` | Retrieve a booking by ID |
| POST | `/api/v1/hall-bookings` | Add a new booking |
| PUT | `/api/v1/hall-bookings/{id}` | Update an existing booking |
| DELETE | `/api/v1/hall-bookings/{id}` | Delete a booking |
| GET | `/api/v1/hall-bookings/reports/dates?start=YYYY-MM-DD&end=YYYY-MM-DD` | Filter bookings by event date range |
| GET | `/api/v1/hall-bookings/reports/capacity?minCapacity=100` | Filter bookings by minimum capacity |
| GET | `/api/v1/hall-bookings/reports/status?status=CONFIRMED` | Filter bookings by booking status |

### Report Filter Parameters

| Report | Query Parameters |
|---|---|
| Event Date Range | `start`, `end` |
| Minimum Capacity | `minCapacity` |
| Booking Status | `status` |

The frontend uses URL query parameters to send report filters to the backend.

## 8. Booking Details and Validation Rules

The system manages the following booking information:

- Booking ID
- Customer Name
- Hall Name
- Event Date
- Hall Capacity
- Rent Amount
- Booking Status

### Validation Rules

- Customer name accepts only uppercase and lowercase English letters.
- Invalid customer-name characters are blocked using JavaScript event listeners.
- Hall name is selected from a dropdown list.
- Event date must be a future date.
- Hall capacity must be greater than 50.
- Rent amount must be greater than zero.
- Booking status can be `CONFIRMED`, `PENDING` or `CANCELLED`.
- The default booking status is `PENDING`.
- Backend validation is applied before saving booking records.

## 9. Application Screenshots

### 9.1 Home Dashboard

 

### 9.2 Add Booking

![Add Booking 1](screenshots/add%20ss1.png)

![Add Booking 2](screenshots/add%20ss2.png)

### 9.3 Edit Booking

![Edit Booking 1](screenshots/edit%20ss1.png)

![Edit Booking 2](screenshots/edit%20ss2.png)

### 9.4 Delete Booking

![Delete Booking 1](screenshots/delete%20ss1.png)

![Delete Booking 2](screenshots/delete%20ss2.png)

### 9.5<img width="1911" height="942" alt="ss1" src="https://github.com/user-attachments/assets/1e12a363-1885-4e25-b72b-0f3bedd4d089" />
 Booking Reports

![Report 1](screenshots/report%20ss1.png)

![Report 2](screenshots/report%20ss2.png)

![Report 3](screenshots/report%20ss3.png)

## 10. Live Demo

The application is currently available for local execution.

**Local URL:** `http://localhost:8080`

A hosted deployment link will be added if the application is deployed online.

## 11. GitHub Repository

[Marriage Hall Booking Management System – GitHub](https://github.com/Rakshithapoojary17/Marriage-Hall_Booking)

## 12. Author Details

**Name:** RAKSHITHA POOJARY

**USN:** 4AL24CS158

**Department:** Computer Science and Engineering

**Institution:** Alva's Institute of Engineering and Technology
