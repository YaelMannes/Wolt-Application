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

    void run();
};

#endif