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

    // Load existing persistent data into the repository system upon startup.
    repository.load();

    // Keep reading and executing commands until the input ends.
    while (true) {
        string input = input_reader.read_line();

        auto command = command_parser.parse(input);

        if (command) {

            command->execute();
        }
    }
}
