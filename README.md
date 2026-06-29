# Wolt Project

## About the Project

This project is a full-stack application inspired by Wolt.

The system consists of:

* Node.js + Express backend
* MongoDB database
* React web application
* React Native mobile application (Expo)

The project allows users to register, log in, browse restaurants, search for food, place orders, and manage restaurants and products according to their permissions.

---

## Main Features

* User registration and login with JWT authentication
* Restaurant management
* Product management
* Restaurant and product search
* Shopping cart and checkout
* Order management
* User profile
* Favorites
* Dark / Light mode
* React Web client
* React Native mobile client

---

## Technologies

* React
* React Native (Expo)
* Node.js
* Express
* MongoDB
* Docker Compose

---

## Running the Project

From the project root directory, run:

```bash
docker compose up --build
```

The web application will be available at:

```text
http://localhost:3000
```

To run the mobile application:

1. Open `mobile/api/api.js`.
2. Update the `API_BASE_URL` with the IPv4 address of the computer running the backend.
3. Open a terminal inside the `mobile` folder and run:

```bash
npm install
npx expo start
```

Scan the QR code using Expo Go.

---

## Project Documentation

The complete project documentation, including setup instructions, screenshots, and demonstrations of the system functionality, is available in the `wiki` folder.

See:

```text
wiki/README.md
```
