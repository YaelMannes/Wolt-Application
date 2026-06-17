# Wolt Web Application

## About the Project:

This project is a full-stack web application inspired by Wolt.
The system consists of a React client application (Exercise 4) and a Node.js + Express server (Exercise 3), following the MVC (Model-View-Controller) architecture.
The application allows users to register, log in, browse restaurants, search for food, view restaurant menus, place orders, and allows restaurant owners to manage restaurants and products.
The goal of the project was to create an application as close as possible to the real Wolt experience, both visually and functionally.


The system allows:

* User registration and login with JWT authentication
* Restaurant management for restaurant owners
* Creating and managing restaurant menus and products
* Browsing nearby restaurants and restaurant menus
* Searching restaurants and products
* Creating and managing food orders
* Switching between Dark Mode and Light Mode
* Protected functionality for authenticated users
* Dynamic interaction with the server for users, restaurants, menus, and orders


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

## Application Features and Rules

### Registration and Login

* Users must complete all required registration fields in order to create a new account.
* Passwords must contain at least 8 characters, including at least one English letter and one number.
* Registration and login forms include input validation, and invalid inputs display appropriate error messages.
* After successful registration, the user is automatically redirected to the Login page.
* After successful login, the user is redirected to the Home page.
* Logged-in users can safely log out of the application.
* After logging out, user-related functionality becomes unavailable until the user logs in again.
* Returning users can log in again using their registered username and password.


### User Permissions

The application supports two user roles:

#### Regular User

A regular user can:

* Browse restaurants and restaurant menus.
* Search for restaurants and products.
* Add products to the cart and place orders.
* Mark restaurants and products as favorites.
* View previous orders.

#### Restaurant Owner

A restaurant owner can perform all actions available to a regular user, and in addition:

* Create new restaurants.
* Manage owned restaurants.
* Add products to restaurant menus.
* Update existing products.
* Mark products as out of stock.

### Protected Actions

* User-related features are only available after login.
* Non-authenticated users cannot access protected functionality such as orders, cart, checkout, profile, or restaurant management features.
* Navigation options change dynamically based on the user's authentication status and role.


### Products and Menus

* Restaurant products are displayed dynamically from the server.
* Products belong to a specific restaurant menu.
* Restaurant owners can add new products to restaurants they manage.
* Restaurant owners can update product details such as name, price, description, image, and availability.
* Products that are marked as out of stock cannot be added to the cart.
* The cart supports products from one restaurant at a time.
* When a user tries to add a product from another restaurant, the application displays a confirmation message.
* The user can either replace the current cart with the new restaurant product or cancel the action and keep the existing cart unchanged.

### Orders

* Users must be logged in in order to place an order.
* An order can only be created after products were added to the cart.
* The cart displays the selected products and the total order price.
* After checkout, the order is saved in the system and connected to the logged-in user.
* Users can view their previous orders.
* Users cannot view or manage orders that belong to another user.



## How to Run the Project

Run the following command from the project root directory using a Linux terminal:

```bash
docker-compose up --build
```

After the project is running, open the React application in the browser:

```text
http://localhost:3000
```

The React application communicates with the server automatically.

## Screenshots

### 1. Docker Compose Startup
![Docker Compose Startup](images/docker_startup.png)

### 2. Home Page Before Login
![Home Page Before Login](images/Home_page_before_login.png)

### 3. Register Page
![Register Page](images/Register_page.png)

### 4. Register Form Example
![Register Form Example](images/register_for_example.png)

### 5. Login Page
![Login Page](images/Login_page.png)

### 6. Home Page After Login
![Home Page After Login](images/Home_page_after_login.png)

### 7. Restaurant Menu Page
![Restaurant Menu Page](images/Restaurant_page.png)

### 8. Shopping Cart
![Shopping Cart](images/Shopping_cart_page.png)

### 9. Checkout Page
![Checkout Page](images/Checkout_page.png)

### 10. Previous Orders
![Previous Orders](images/Previous_orders_page.png)

### 11. User Profile
![User Profile](images/Profile_page.png)
