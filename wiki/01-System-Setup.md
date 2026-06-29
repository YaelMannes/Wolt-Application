# System Setup

This page explains how to run the entire project.

## Project Structure

Our project includes:

- MongoDB database
- Node.js + Express backend
- React web application
- React Native mobile application (Expo)

The backend handles all API requests and stores the data in MongoDB.
Both the web application and the mobile application use the same backend.

## Running the System

Open a Linux terminal from the project folder and run:

```bash
docker compose up --build
```

This command starts:

- MongoDB
- Backend server
- React web application

### Screenshot

Screenshot of Docker Compose running.

```markdown
![Docker Compose](images/setup/docker-compose.jpeg)
```

## Checking the Backend

The backend runs on port `8080`.

Run the following command:

```bash
curl http://localhost:8080/api/restaurants
```

If everything is running correctly, the server returns the list of restaurants.

### Screenshot

```markdown
![Backend Check](images/setup/backend-check.jpeg)
```

## Running the Mobile App

Before running the mobile application, open:

```text
mobile/src/services/api.js
```

Update line 3 with the IPv4 address of the computer running the backend.

Example:

```javascript
const API_BASE_URL = "http://192.168.1.185:8080/api";
```

Replace the IP address with your own IPv4 address.

Then open a terminal inside the `mobile` folder and run:

```bash
npm install
npx expo start
```

Scan the QR code using Expo Go.

### Screenshot

```markdown
![Expo Start](images/setup/expo-start.jpeg)
```

## Expected Result

At this point:

- MongoDB is running.
- The backend server is running.
- The web application is running.
- The mobile application is connected to the backend.