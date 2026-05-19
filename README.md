# Recommendation System (Wolt Project)
## About the Project:
This project is a client-server recommendation system that manages users and their products, and provides product recommendations.
The server is written in C++ and communicates with a Python client using TCP sockets.  
The project is built using object-oriented design, interfaces, and separation between components.



The system allows:
- Adding products to a user
- Updating an existing user's product list
- Deleting products from a user
- Getting up to 10 best product recommendations for a user based on a product
- Displaying the available commands


## Main Components:
### Server Components
- TcpServer - manages incoming client connections and starts the server.
- TcpClientHandler - handles communication with connected clients.
- CommandParser - converts client input into matching commands.
- ProductRepository - stores and manages user-product data.
- RecommendationEngine - handles recommendation logic.
- FileStorage - responsible for loading and saving data.

### Commands
- DELETECommand - removes products from a user.
- GETCommand - returns up to 10 product recommendations.
- PATCHCommand - updates an existing user's product list.
- POSTCommand - creates a new user and adds products to that user.
- HELPCommand - prints available commands.

### Client Components
- client.py - Python client that communicates with the server using TCP sockets.
- SocketInputReader - reads client input from the socket.
- SocketOutputWriter - sends responses back to the client.


## How to run the project:
The project should be run using two terminals: one for the server and one for the client.
### Terminal 1: Server
1. WSL
2. docker build -t project .
3. docker run -it --rm --name project-server -p 5050:5050 -v "$(pwd)/data:/usr/src/recommendation_system/build/data" project ./recommendation_system 5050
### Terminal 2: Client
1. WSL
2. docker build -t project-client ./client
3. docker run -it --rm project-client host.docker.internal 5050

### To stop the server:
The server runs with the --rm flag, which automatically removes the container after it stops.
This allows reusing the same port without changing the port number each time.

Open another WSL terminal and run:
docker stop project-server


## Extensibility and Design Choices
Already in Exercise 1, the project was designed using interfaces and separation between components.  
Because of this design, the system could be extended in Exercise 2 without major changes to the existing implementation.
For example, when new commands (`POST`, `GET`, `PATCH`, `DELETE`) were added, the existing architecture allowed us to extend the system by implementing new command classes and updating the `CommandParser`, without changing the main logic of the project.
In addition, when command names were changed during development, only the relevant command names needed to be updated, while the overall system structure and logic remained unchanged.
Because of this design, changes in command output format did not require changes to the core system logic. Most updates were local to the relevant command implementations, while the main architecture remained unchanged.

Similarly, moving from console-based input/output to socket-based communication did not require major changes to the recommendation or data-management logic. Since input and output responsibilities were separated from the business logic using interfaces, we were able to replace console communication with socket communication while keeping most of the existing code unchanged.
### Future Support for Multiple Clients
The current implementation supports one client connection at a time, but the server and client-handling logic were separated into dedicated components.  
This makes it easier to extend the project in the future to support multiple clients.

## Example Run
The following example demonstrates a client-server interaction using a pre-existing data file ('data.txt') that already contains users and products.

```text
HELP
POST 12 101 102 103
PATCH 12 104 105
GET 12 101
DELETE 12 102
GET 12 101
```
## Screenshots
The following screenshots demonstrate the system execution and data updates.
### Data Before Example Run
![Data Before Example Run](images/data_before_run.png)

### Server and Client
![Server and Client](images/server_client.png)

### Example Run
![Example Run](images/run_example.png)

### Data After Example Run
![Data After Example Run](images/data_after_run.png)
