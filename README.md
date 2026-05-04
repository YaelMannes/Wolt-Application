# Project
# Recommendation System (Wolt Project)
About the Project:
This project is a command-line application that manages users and their products, and provides product recommendations.

The system allows:
1. Adding products to a user
2. Getting up to 10 best product recommendations for a user based on a product
3. Displaying available commands

The project is built using object-oriented design with interfaces and separation between components.

## Main Components:
- Application - runs the program loop  
- CommandParser - converts user input into commands  
- AddCommand - adds products to a user  
- RecommendCommand - generates recommendations  
- HelpCommand - prints available commands  
- ProductRepository - stores user-product data  
- RecommendationEngine - handles recommendation logic  
## How to run the project:
1. docker build -t project .
2. docker run -it -v "${PWD}/data:/usr/src/recommendation_system/build/data" project

Run our tests:
1. docker build -t project .
2. docker run project ./runTests

## Notes:
- The system uses interfaces to keep the code modular  
- Commands are created dynamically by CommandParser  
- ProductRepository manages all the data  
- FileStorage is used for saving/loading data  
- RecommendationEngine contains the recommendation logic  
- Each recommendation request returns up to 10 best matching products  

## Screenshots
![Recommend Example](images/example_run.png)

