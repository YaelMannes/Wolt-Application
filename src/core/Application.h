#ifndef APPLICATION_H
#define APPLICATION_H

#include "../interfaces/IInputReader.h"
#include "../interfaces/ICommandParser.h"
#include "ProductRepository.h"

/**
 * Main application class responsible for running the CLI system.
 * 
 * This class coordinates input reading, command parsing, and interaction
 * with the product repository. It manages the application lifecycle,
 * including initialization and the main execution loop.
 */
class Application {
private:
    IInputReader& input_reader;
    ICommandParser& command_parser;
    ProductRepository& repository;

public:
    /**
     * Constructs the Application.
     * 
     * @param input_reader Reference to the input reader used to read user input.
     * @param command_parser Reference to the parser that converts input into commands.
     * @param repository Reference to the product repository holding application data.
     */
    Application(
        IInputReader& input_reader,
        ICommandParser& command_parser,
        ProductRepository& repository
    );

    /**
    * Executes a single standalone command string.
    *
    * @param command_str The raw input command string to be executed.
    * @return std::string The execution result or response message from the system.
    */
    std::string execute_single_command(const std::string& command_str);

    /**
     * Runs the application.
     * 
     * Loads existing data (if available) and starts an infinite loop
     * that continuously:
     * 1. Reads user input
     * 2. Parses it into a command
     * 3. Executes the command
     */
    void run();
};

#endif