# System Setup

This page explains how we run the full project together.

## Project Structure

Our project contains:

- MongoDB database
- Backend server with Node.js and Express
- React web application
- React Native mobile application with Expo

The backend is responsible for the API requests and for saving the data in MongoDB.
The web client and the mobile client both use the backend API.

## Running the Web System

Open a Linux terminal from the main project folder and run:

```bash
docker compose up --build
```

This command builds and runs:

- MongoDB
- Backend server
- React web client

After the containers are running, open the web application:

```text
http://localhost:3000
```

### Screenshot

Screenshot of Docker Compose running:

```markdown
![Docker Compose](images/setup/docker-compose.png)
```

Screenshot of the web application running:

```markdown
![Web Home Page](images/setup/web-home.png)
```

## Checking the Backend

The backend runs on port `8080`.

Example request:

```bash
curl http://localhost:8080/api/restaurants
```

This should return the list of restaurants from the server.

### Screenshot

```markdown
![Backend Check](images/setup/backend-check.png)
```

## Running the Mobile App

Before running the mobile application, open this file:

```text
mobile/src/services/api.js
```

In line 3, update the API address:

```javascript
const API_BASE_URL = "http://192.168.1.185:8080/api";
```

Replace the IP address with the personal IPv4 address of the computer that runs the backend.

For example:

```javascript
const API_BASE_URL = "http://192.168.X.XXX:8080/api";
```

We need this because the mobile phone does not use the same `localhost` as the computer.
The phone has to connect to the backend using the computer IP address.

Then open a terminal inside the `mobile` folder and run:

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go.

### Screenshot

```markdown
![Expo Start](images/setup/expo-start.png)
```

## Expected Result

At the end of this stage:

- MongoDB is running.
- Backend is running.
- React web client is running.
- Expo mobile client is running.
- Both clients can communicate with the same backend.
