#include "Application.h"

using namespace std;

// Constructor.
Application::Application(
    IInputReader& input_reader,
    ICommandParser& command_parser,
    ProductRepository& repository
) : input_reader(input_reader),
    command_parser(command_parser),
    repository(repository) {
}

// Runs the main application.
void Application::run() {
    string input;

    // Load existing data from file into memory
    repository.load();
    
    while (true) {

        // Read Input
        input = input_reader.read_line();

        // Parse command
        auto command = command_parser.parse(input);

        // Execute the command
        if (command) {
            command->execute();
        }
    }
}