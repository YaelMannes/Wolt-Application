#ifndef APPLICATION_H
#define APPLICATION_H

#include "../interfaces/IInputReader.h"
#include "../interfaces/ICommandParser.h"
#include "ProductRepository.h"

class Application {
private:
    IInputReader& input_reader;
    ICommandParser& command_parser;
    ProductRepository& repository;

public:
    // Creates the main application object.
    Application(
        IInputReader& input_reader,
        ICommandParser& command_parser,
        ProductRepository& repository
    );

    // Loads data and runs the infinite command loop.
    void run();
};

#endif