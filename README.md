# Rent-Went

Small car rental demo project with a Spring Boot backend and an Ionic/Angular frontend.

**Repository structure**
- `RentCar/` — Spring Boot backend (Java 23, Spring Boot 3.4.x, JPA, MySQL, JWT auth)
- `frontRentCar/` — Ionic/Angular frontend (Angular 19, Ionic 8)

**Summary**
This project implements a simple car rental platform. The backend exposes REST endpoints to manage users, vehicles and bookings and secures routes with JWT. The frontend is an Ionic/Angular SPA that calls the backend and stores JWT tokens in `localStorage`.

**Backend (RentCar)**
- Tech: Java 23, Spring Boot 3.4.x, Spring Security, Spring Data JPA, MySQL, jjwt (JWT)
- Build: Maven (`mvnw` provided)
- Default server port: `8081` (configured in `src/main/resources/application.properties`)
- Database: MySQL (configured URL: `jdbc:mysql://localhost:3306/RentCars_db`)
- JWT: secret and expiry in `application.properties` (`security.jwt.secret-key`, `security.jwt.expiration-time`)
- CORS: explicitly allows `http://localhost:8100` (Ionic dev server)

Important backend files to inspect:
- `pom.xml` — dependencies and build config
- `src/main/java/com/projet/RentCar/controllers` — REST controllers (`/auth`, `/users`, `/vehicules`, `/bookings`)
- `src/main/java/com/projet/RentCar/configs` — security configuration and JWT filter
- `src/main/resources/application.properties` — DB, port, JWT secret

Key backend endpoints
- POST `/auth/signup` — register new user (accepts JSON register payload)
- POST `/auth/login` — login, returns `{ token, expiresIn, userInfo }`
- GET `/users/me` — get authenticated user (requires `Authorization: Bearer <token>`)
- POST `/users` — create user
- PUT `/users/update/{id}` — update user
- DELETE `/users/delete/{id}` — delete user
- POST `/vehicules` — create vehicle (authenticated)
- GET `/vehicules/page` — paginated vehicles
- GET `/vehicules/{id}` — get vehicle details
- GET `/vehicules/search?search=...` — search vehicles
- GET `/vehicules/location?location=...` — vehicles by location
- GET `/vehicules/myVehicules/{userId}` — vehicles owned by user
- PUT `/vehicules/update/{id}` — update vehicle
- DELETE `/vehicules/{id}` — delete vehicle
- PUT `/vehicules/rate/{id}?rating=...` — rate a vehicle
- POST `/bookings` — create booking
- GET `/bookings/page/{userId}` — paginated bookings for user
- GET `/bookings/{userId}` — list bookings for user
- DELETE `/bookings/{id}` — cancel booking

Security notes
- All endpoints except `/auth/**` require a valid JWT in `Authorization: Bearer <token>` header.
- The backend decodes tokens with a base64 secret stored in `application.properties`.

How to run the backend (local)
1. Ensure MySQL is running and accessible.
2. Update database credentials in `RentCar/src/main/resources/application.properties` if needed.
3. From project root (Windows PowerShell):

```powershell
cd .\RentCar
.\mvnw spring-boot:run
```

Or build and run the jar:

```powershell
cd .\RentCar
.\mvnw -DskipTests package
java -jar target\RentCar-0.0.1-SNAPSHOT.jar
```

The backend listens on port `8081` by default.

**Frontend (frontRentCar)**
- Tech: Ionic 8 + Angular 19
- Dev server: `ng serve` (npm script `start`) — Ionic will serve at `http://localhost:8100`
- Frontend stores JWT token in `localStorage` key `auth_token` and sends it in `Authorization` headers for protected API calls.
- API base URLs are hard-coded in services to `http://localhost:8081`.

How to run the frontend (local)
1. Install dependencies:

```powershell
cd .\frontRentCar
npm install
```

2. Run dev server:

```powershell
npm start
```

Open `http://localhost:8100` in a browser.
