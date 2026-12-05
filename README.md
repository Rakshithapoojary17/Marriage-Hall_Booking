 
# HallBook – Marriage Hall Booking Management System

## 1. About the Project

HallBook is a web-based Marriage Hall Booking Management System developed using Spring Boot. It helps users manage marriage hall bookings easily.

The system allows users to add, view, update, and delete booking details. It also provides booking reports and a dashboard to view booking information.

## 2. Features

- Dashboard with booking statistics
- Add new hall bookings
- View all booking records
- Edit existing booking details
- Delete booking records
- Search bookings
- Filter bookings by status
- Generate booking reports
- Form validation
- MySQL database connectivity

## 3. Technologies Used

- Java
- Spring Boot
- Spring Data JPA
- MySQL
- HTML
- CSS
- JavaScript
- Bootstrap
- Maven

## 4. Project Structure

```text
marriage-hall-booking/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/aiet/marriagehall/
│       │
│       └── resources/
│           ├── static/
│           │   ├── css/
│           │   ├── js/
│           │   └── index.html
│           │
│           └── application.properties
│
└── pom.xml
```

## 5. Database

**Database Name:** `marriage_hall_db`

The system uses MySQL to store marriage hall booking details.

## 6. How to Run the Project

1. Clone or download the project.
2. Open the project in Eclipse or Spring Tool Suite.
3. Configure the MySQL database.
4. Update the database username and password in `application.properties`.
5. Run the Spring Boot application.
6. Open the browser and visit:

```text
http://localhost:8080
```

## 7. Application Screenshots

### 9.1 Home Dashboard

![Home Dashboard 1](screenshots/ss1.webp)

![Home Dashboard 2](screenshots/ss2.webp)

### 9.2 Add Booking

![Add Booking 1](screenshots/add-ss1.webp)

![Add Booking 2](screenshots/add-ss2.webp)

### 9.3 Edit Booking

![Edit Booking 1](screenshots/edit-ss1.webp)

![Edit Booking 2](screenshots/edit-ss2.webp)

### 9.4 Delete Booking

![Delete Booking 1](screenshots/delete-ss1.webp)

![Delete Booking 2](screenshots/delete-ss2.webp)

### 9.5 Booking Reports

![Booking Report 1](screenshots/report-ss1.webp)

![Booking Report 2](screenshots/report-ss2.webp)

![Booking Report 3](screenshots/report-ss3.webp)

## 8. Application Validation

The application includes validation to ensure that the entered booking details are correct.

- Customer name and hall name validation
- Hall capacity validation
- Rent amount validation
- Event date validation
- Duplicate booking validation
- No-change detection while editing

## 9. GitHub Repository

**Project Name:** HallBook – Marriage Hall Booking Management System

**Repository:** Add your GitHub repository link here.

## 10. Author

**Name:** Rakshitha Poojary

**Course:** B.E. Computer Science and Engineering

**College:** Alva's Institute of Engineering & Technology

