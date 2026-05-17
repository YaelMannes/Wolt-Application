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

    repository.load();

    //string input;
    
    //while (true) {

        // Read Input
        //input = input_reader.read_line();

        // Parse command
        //auto command = command_parser.parse(input);

        // Execute the command
        //if (command) {
            //command->execute();
        //}
    //}
}

std::string Application::execute_single_command(const std::string& command_str) {
    if (command_str.empty()) {
        return "";
    }
    
    try {

        auto command = command_parser.parse(command_str);
        if (command) {

            command->execute();

            return "Command executed successfully\n";
        }
    } catch (const std::exception& e) {
        return "Error: " + std::string(e.what()) + "\n";
    }
    return "Unknown error\n";
}