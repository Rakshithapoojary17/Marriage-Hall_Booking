# Marriage Hall Booking Management System

A complete mini-project built to match the uploaded specification: Spring Boot REST API, layered Controller → Service → Spring Data JPA Repository → MySQL, and Bootstrap 5 + Vanilla JavaScript frontend served from `src/main/resources/static`.

## Included
- Full CRUD: create, list, view by ID, update and delete bookings.
- Report endpoints: event date range, minimum hall capacity, booking status.
- Frontend dashboard with summary cards, responsive booking table, search/status filters, create/edit modal, delete confirmation and report controls.
- Validation: future event date, capacity greater than 50, rent greater than zero, allowed statuses, and conflict check (same hall + date; cancelled bookings don't block).
- SQL schema and configurable database credentials.

## Requirements
- Java 17 or newer
- Maven 3.8+
- MySQL 8 (or compatible)

## Run in Spring Boot
1. Extract the ZIP and open the `marriage-hall-booking` folder in IntelliJ IDEA / Eclipse as a Maven project.
2. Start MySQL. Create database by running `database/schema.sql`, or let Hibernate create it using the default JDBC URL.
3. Set your MySQL password in `src/main/resources/application.properties` (`spring.datasource.password`). Better: set environment variables `DB_USERNAME` and `DB_PASSWORD`. Optional `DB_URL` overrides the JDBC URL.
4. Run `MarriageHallBookingApplication.java`, or in the project terminal run:
   ```bash
   mvn spring-boot:run
   ```
5. Open **http://localhost:8080**. The frontend is served by Spring Boot; no separate frontend server is required.

## API endpoints
Base URL: `/api/v1/hall-bookings`

| Method | Endpoint | Purpose | Success |
|---|---|---|---|
| POST | `/api/v1/hall-bookings` | Create booking (JSON body) | 201 |
| GET | `/api/v1/hall-bookings` | List bookings | 200 |
| GET | `/api/v1/hall-bookings/{id}` | Get one booking | 200 |
| PUT | `/api/v1/hall-bookings/{id}` | Update booking (JSON body) | 200 |
| DELETE | `/api/v1/hall-bookings/{id}` | Delete booking | 204 |
| GET | `/api/v1/hall-bookings/reports/dates?start=YYYY-MM-DD&end=YYYY-MM-DD` | Date-range report | 200 |
| GET | `/api/v1/hall-bookings/reports/capacity?minCapacity=100` | Capacity report (min must be >50) | 200 |
| GET | `/api/v1/hall-bookings/reports/status?status=CONFIRMED` | Status report | 200 |

Example POST body:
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

Valid status values: `CONFIRMED`, `PENDING`, `CANCELLED`.

## Project structure
```text
src/main/java/com/aiet/marriagehall/
  controller/MarriageHallController.java
  service/MarriageHallService.java
  repository/MarriageHallRepository.java
  entity/MarriageHallBooking.java
  MarriageHallBookingApplication.java
src/main/resources/
  application.properties
  static/index.html
  static/css/style.css
  static/js/app.js
database/schema.sql
```

## Notes
- Do not expose or commit your real database password.
- Bootstrap and Google Fonts are loaded from CDNs, so internet access is needed for those external assets. The app and API themselves run locally.
- Database records are persisted in MySQL; the frontend does not use mock arrays as its datastore.
