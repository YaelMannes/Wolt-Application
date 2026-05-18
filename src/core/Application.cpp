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

    // Load existing persistent data into the repository system upon startup
    repository.load();

}

// Executes a single isolated command string.
std::string Application::execute_single_command(const std::string& command_str) {
    // Return an empty response if the received command is empty
    if (command_str.empty()) {
        return "";
    }
    
    try {
        // Parse the raw text string into a dynamic Command object using the factory parser
        auto command = command_parser.parse(command_str);

        // If a valid command object was built, execute its behavior
        if (command) {
            command->execute();
            return "Command executed successfully\n";
        }
        // catch runtime domain errors and safely forward them as network/text responses
    } catch (const std::exception& e) {
        return "Error: " + std::string(e.what()) + "\n";
    }
    return "Unknown error\n";
}