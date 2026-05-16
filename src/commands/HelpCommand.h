#ifndef HELP_COMMAND_H
#define HELP_COMMAND_H

#include "../interfaces/ICommand.h"
#include "../interfaces/IOutputWriter.h"

using namespace std;

/**
 * Command responsible for displaying the list of supported commands.
 * 
 * This command prints usage instructions to the user via the provided
 * output writer, typically as part of the CLI interface.
 */
class HelpCommand : public ICommand {
private:
    IOutputWriter& output_writer;

public:
    /**
     * Constructs a HelpCommand.
     * 
     * @param output_writer Reference to the output writer used to print messages.
     */
    explicit HelpCommand(IOutputWriter& output_writer);

    /**
     * Executes the help command.
     * 
     * Prints the list of supported commands in the exact required format.
     */
    void execute() override;
};

#endif
