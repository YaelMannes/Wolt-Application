#include "Application.h"

using namespace std;

// Constructor - stores references to system components.
Application::Application(
    IInputReader& input_reader,
    ICommandParser& command_parser,
    ProductRepository& repository
) : input_reader(input_reader),
    command_parser(command_parser),
    repository(repository) {
}

// Runs the main application flow.
void Application::run() {
    while (true) {
        string input = input_reader.read_line();

        unique_ptr<ICommand> command = command_parser.parse(input);

        if (command != nullptr) {
            command->execute();
        }
    }
}