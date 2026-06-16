# Wolt Web Application

## About the Project:

This project is a full-stack web application inspired by Wolt.
The system consists of a React client application (Exercise 4) and a Node.js + Express server (Exercise 3), following the MVC (Model-View-Controller) architecture.
The application allows users to register, log in, browse restaurants, search for food, view restaurant menus, place orders, and manage restaurants.
The goal of the project was to create an application as close as possible to the real Wolt experience, both visually and functionally.


The system allows:

* User registration and login with JWT authentication
* Restaurant management for restaurant owners
* Creating and managing restaurant menus and products
* Browsing nearby restaurants and restaurant menus
* Searching restaurants and products
* Creating and managing food orders
* Switching between Dark Mode and Light Mode
* Protected routes for authenticated users
* Real-time interaction with the server for users, restaurants, menus, and orders


## Main Components

### React Client Application

* React components - build the application screens and reusable UI parts.
* Pages - display the main application screens such as Login, Register, Home, Restaurant, Cart, Checkout, and User Profile.
* Services - communicate with the server using HTTP requests.
* Router - enables navigation between pages without reloading the application.
* State management - uses React hooks such as useState and useRef.

### Web API Server

* Express Server - handles incoming HTTP requests from the React client.
* Routes - define the available API endpoints.
* Controllers - handle incoming requests and responses.
* Services - handle the main operations of the system.
* Models - manage the application data.

### API Endpoints
- `/api/users` - user registration and retrieval.
- `/api/tokens` - user login.
- `/api/restaurants` - restaurant management.
- `/api/restaurants/:id/products` - product management for a specific restaurant.
- `/api/orders` - order management.
- `/api/search` - restaurant and product search.
  
## How to Run the project:
The project should be run from a Linux terminal using separate terminals for the recommendation server, the web server, and API testing.

The system consists of:
- A Node.js web server (Exercise 3)
- A recommendation server from Exercise 2

Run the commands in the following order:
1. Start the recommendation server (Terminal 1)
2. Start the web server (Terminal 2)
3. Run API tests using curl commands (Terminal 3)

### Terminal 1: Recommendation Server
Run the recommendation server from Exercise 2.

Build the image and start the server:
```bash
docker build -f Dockerfile.ex2 -t project-ex2 .
docker network create project-network || true
docker run -it --rm --name project-ex2-server -p 5050:5050 --network project-network -v "$(pwd)/data:/usr/src/recommendation_system/build/data" project-ex2 ./recommendation_system 5050
```

The docker network create project-network || true command creates the shared Docker network.
If the network already exists, Docker may print a message, but the project can continue running normally.

### Terminal 2: Web Server
After the recommendation server is running, start the web server.

Build the image and start the server:
```bash
docker build -t project-web .
docker run -it --rm --name project-web-server -p 8080:8080 --network project-network -e RECOMMENDATION_HOST=project-ex2-server -e RECOMMENDATION_PORT=5050 project-web
``` 

### Terminal 3: API Testing
After both servers are running, use curl commands to test the API endpoints.

Example:
```bash
curl -i -X POST http://localhost:8080/api/restaurants \
-H "Content-Type: application/json" \
-d '{"name":"pizza","cuisine":"italian","address":"main street 1","openingHours":"10:00-22:00"}'
```

### To stop the servers
Open another Linux terminal and run:
```bash
docker stop project-ex2-server
docker stop project-web-server
```

## Extensibility and Design Choices

The project was designed with modularity and separation between components starting from Exercise 2.
The recommendation system was implemented as a separate server using object-oriented design and clear separation between system responsibilities.
In Exercise 3, the project was extended with a web server built using Node.js, Express, and MVC architecture.
This structure allows adding new features with minimal changes to the existing code.
For example, new API endpoints can be added by creating new routes, controllers, services, and models without affecting the overall system structure.
In addition, the recommendation server from Exercise 2 remains independent and can communicate with the web server when recommendation-related functionality is required.
This design improves code organization, readability, maintainability, and future extensibility.


## Example Run
The following example demonstrates API requests using curl after starting both the recommendation server (Exercise 2) and the web server.
## User API:
### Create a User
The email field is optional.
```bash
curl -i -X POST http://localhost:8080/api/users \
-H "Content-Type: application/json" \
-d '{"username":"meytav","password":"1234","name":"Meytav","phone":"050","address":"Haifa","email":"meytav@example.com"}'
```
### Login
```bash
curl -i -X POST http://localhost:8080/api/tokens \
-H "Content-Type: application/json" \
-d '{"username":"meytav","password":"1234"}'
```
### Get User Information
```bash
curl -i http://localhost:8080/api/users/1
```

## Restaurants API
### Create Restaurant
```bash
curl -i -X POST http://localhost:8080/api/restaurants \
-H "Content-Type: application/json" \
-d '{"name": "pizza", "cuisine": "italian", "address": "main street 1", "openingHours": "10:00-22:00"}'
```
### Get All Restaurants
```bash
curl -i http://localhost:8080/api/restaurants
```
### Get Restaurant by ID
```bash
curl -i http://localhost:8080/api/restaurants/1
```
### Update Restaurant
```bash
curl -i -X PATCH http://localhost:8080/api/restaurants/1 \
-H "Content-Type: application/json" \
-d '{"address": "new street 5"}'
```
### Delete Restaurant
```bash
curl -i -X DELETE http://localhost:8080/api/restaurants/1
```

## Products API
### Create Product
```bash
curl -i -X POST http://localhost:8080/api/restaurants/1/products \
-H "Content-Type: application/json" \
-d '{"name": "margherita", "price": 50, "calories": 800, "ingredients": ["dough", "sauce"]}'
```
### Get All Products for Restaurant
```bash
curl -i http://localhost:8080/api/restaurants/1/products
```
### Get Product by ID
This request also reports a product view to the recommendation server from Exercise 2.
```bash
curl -i -H "userid: 1" \
http://localhost:8080/api/restaurants/1/products/1
```
### Update Product
```bash
curl -i -X PATCH http://localhost:8080/api/restaurants/1/products/1 \
-H "Content-Type: application/json" \
-d '{"price": 55}'
```
### Delete Product
```bash
curl -i -X DELETE \
-H "userid: 1" \
http://localhost:8080/api/restaurants/1/products/1
```

Requests that require a logged-in user should include the `userid` HTTP header.
## Orders API
### Create Order
```bash
curl -i -X POST http://localhost:8080/api/orders \
-H "Content-Type: application/json" \
-H "userid: 1" \
-d '{"restaurantId": 1, "products": [{"productId": 1, "quantity": 2}], "deliveryAddress": "Herzel 12", "notes": "Ring the bell"}'
```
### Get All Orders for User
```bash
curl -i -X GET http://localhost:8080/api/orders \
-H "userid: 1"
```
### Get Order by ID
```bash
curl -i -X GET http://localhost:8080/api/orders/1 \
-H "userid: 1"
```
### Update Order
```bash
curl -i -X PATCH http://localhost:8080/api/orders/1 \
-H "Content-Type: application/json" \
-H "userid: 1" \
-d '{"status": "delivered", "deliveryAddress": "Herzel 15", "notes": "Leave it at the backdoor"}'
```
### Try to Access Another User's Order
```bash
curl -i -X GET http://localhost:8080/api/orders/1 \
-H "userid: 999"
```
### Delete Order
```bash
curl -i -X DELETE http://localhost:8080/api/orders/1 \
-H "userid: 1"
```

## Screenshots

The following screenshots demonstrate server startup and example API requests and responses.
### Server Startup
![Server Startup](images/server_startup.png)
### Create User and Get User
![Create User and Get User](images/1_create_user_and_get_user.png)
### Invalid User Registration
![Invalid User Registration](images/2_invalid_user_registration.png)
### Invalid Login
![Invalid Login](images/3_invalid_login.png)
