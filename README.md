# Marriage Hall Booking Management System

A full-stack web application developed using **HTML5, CSS3, Bootstrap 5, JavaScript, Java Spring Boot, Spring Data JPA and MySQL** to manage marriage hall bookings.

The system allows users to create, view, update and delete bookings, check hall availability, prevent duplicate bookings and generate booking reports.

## Features

- **Full CRUD Operations:** Create, view, update and delete marriage hall bookings.
- **Dashboard:** Displays total bookings, confirmed bookings, pending bookings and total revenue.
- **Search and Filters:** Search bookings and filter them by booking status.
- **Booking Reports:** Generate reports based on event date range, minimum hall capacity and booking status.
- **Duplicate Booking Prevention:** The same marriage hall cannot be booked by two customers on the same event date. Different halls can be booked on the same date. Cancelled bookings do not block new bookings.
- **Form Validation:** Validates customer name, hall name, future event date, hall capacity greater than 50 and rent amount greater than zero.
- **Booking Status:** Supports CONFIRMED, PENDING and CANCELLED statuses.
- **Responsive Interface:** Uses Bootstrap 5 for a responsive user interface.
- **Database Persistence:** Stores booking records in MySQL using Spring Data JPA.

## Technologies Used

| Area | Technology |
|---|---|
| Frontend | HTML5, CSS3, Bootstrap 5 |
| Frontend Logic | Vanilla JavaScript, Fetch API |
| Backend | Java, Spring Boot |
| REST API | Spring Web |
| Persistence | Spring Data JPA, Hibernate |
| Database | MySQL |
| Build Tool | Maven |

## System Architecture

The application follows a layered Spring Boot architecture:

1. **Presentation Layer:** MarriageHallController handles REST API requests.
2. **Business Logic Layer:** MarriageHallService handles booking operations, validation and duplicate booking checks.
3. **Persistence Layer:** MarriageHallRepository extends JpaRepository and communicates with the database.
4. **Database Layer:** MySQL stores marriage hall booking records.

### Database Structure

**Table:** `MarriageHallBookings`

| Column | Data Type | Constraint |
|---|---|---|
| BookingID | INT | Primary Key, Auto Increment |
| CustomerName | VARCHAR(100) | NOT NULL |
| HallName | VARCHAR(100) | NOT NULL |
| EventDate | DATE | NOT NULL |
| HallCapacity | INT | NOT NULL |
| RentAmount | DECIMAL(10,2) | NOT NULL |
| BookingStatus | VARCHAR(20) | NOT NULL |

## Business Rules and Validation

- Customer name and hall name are required.
- Event date must be a future date.
- Hall capacity must be greater than 50.
- Rent amount must be greater than zero.
- Booking status must be CONFIRMED, PENDING or CANCELLED.
- A hall cannot have two active bookings on the same event date.
- Cancelled bookings do not block the hall from being booked again.
- When updating a booking, the system excludes the current booking while checking for conflicts.
- Client-side and server-side validations are implemented.

## REST API Endpoints

**Base URL:** `/api/v1/hall-bookings`

| HTTP Method | Endpoint | Purpose | Status |
|---|---|---|---|
| POST | `/api/v1/hall-bookings` | Create a booking | 201 Created |
| GET | `/api/v1/hall-bookings` | Display all bookings | 200 OK |
| GET | `/api/v1/hall-bookings/{id}` | Get booking by ID | 200 OK |
| PUT | `/api/v1/hall-bookings/{id}` | Update booking | 200 OK |
| DELETE | `/api/v1/hall-bookings/{id}` | Delete booking | 204 No Content |
| GET | `/api/v1/hall-bookings/reports/dates?start=YYYY-MM-DD&end=YYYY-MM-DD` | Date range report | 200 OK |
| GET | `/api/v1/hall-bookings/reports/capacity?minCapacity=100` | Minimum capacity report | 200 OK |
| GET | `/api/v1/hall-bookings/reports/status?status=CONFIRMED` | Booking status report | 200 OK |

The application also returns error responses for invalid requests and bookings that cannot be found.

## Sample JSON Request

```json
{
  "customerName": "Ananya Rao",
  "hallName": "Grand Orchid Hall",
  "eventDate": "2027-02-15",
  "hallCapacity": 350,
  "rentAmount": 85000.00,
  "bookingStatus": "PENDING"
}
```

**Allowed booking statuses:**
- CONFIRMED
- PENDING
- CANCELLED

## Project Structure

```text
marriage-hall-booking/
│
├── database/
│   └── schema.sql
│
├── src/main/java/com/aiet/marriagehall/
│   ├── controller/
│   │   └── MarriageHallController.java
│   ├── service/
│   │   └── MarriageHallService.java
│   ├── repository/
│   │   └── MarriageHallRepository.java
│   ├── entity/
│   │   └── MarriageHallBooking.java
│   └── MarriageHallBookingApplication.java
│
├── src/main/resources/
│   ├── application.properties
│   └── static/
│       ├── index.html
│       ├── css/
│       │   └── style.css
│       └── js/
│           └── app.js
│
├── pom.xml
└── README.md
```

## Requirements

- Java 17 or newer
- Maven 3.8 or newer
- MySQL 8 or compatible database
- Internet connection for Bootstrap and Google Fonts CDN resources

## How to Run the Project

1. Extract the project ZIP file.
2. Open the `marriage-hall-booking` folder in Eclipse or IntelliJ IDEA as a Maven project.
3. Start MySQL.
4. Create the database by executing `database/schema.sql`.
5. Configure the database username and password in `src/main/resources/application.properties`, or use the environment variables `DB_USERNAME` and `DB_PASSWORD`. The optional `DB_URL` variable can override the JDBC URL.
6. Run `MarriageHallBookingApplication.java`, or execute:

```bash
mvn spring-boot:run
```

7. Open the application in your browser:

**http://localhost:8080**

The frontend is served directly by Spring Boot. No separate frontend server is required.

## Screenshots

Add screenshots of the following project outputs:

1. Application dashboard.
2. Create booking form.
3. Booking list with status badges.
4. Edit and delete operations.
5. Duplicate booking validation message.
6. Date range report.
7. Minimum capacity report.
8. Booking status report.
9. MySQL database records.

## Important Notes

- Booking information is stored in MySQL.
- The frontend communicates with the Spring Boot REST API using JavaScript Fetch API.
- The application uses Spring Data JPA for database operations.
- Do not upload real database passwords or other secrets to GitHub.
- Generated build files such as the `target/` directory should not be included in the source repository.

## Conclusion

The Marriage Hall Booking Management System provides a simple and efficient way to manage marriage hall reservations. It uses a layered Spring Boot architecture, MySQL database persistence and a responsive Bootstrap frontend. It also prevents duplicate hall bookings and provides useful reports for managing reservations.

Dashboard ss:

https://github.com/Rakshithapoojary17/Marriage-Hall_Booking/blob/main/ss1.png

https://github.com/Rakshithapoojary17/Marriage-Hall_Booking/blob/main/ss2.png

Adding:

https://github.com/Rakshithapoojary17/Marriage-Hall_Booking/blob/main/add%20s1.png

https://github.com/Rakshithapoojary17/Marriage-Hall_Booking/blob/main/add%20ss2.png

Edit:

https://github.com/Rakshithapoojary17/Marriage-Hall_Booking/blob/main/update%20ss1.png

https://github.com/Rakshithapoojary17/Marriage-Hall_Booking/blob/main/update%20ss2.png

Delete:

https://github.com/Rakshithapoojary17/Marriage-Hall_Booking/blob/main/delete%20ss1.png

https://github.com/Rakshithapoojary17/Marriage-Hall_Booking/blob/main/delete%20ss2.png
