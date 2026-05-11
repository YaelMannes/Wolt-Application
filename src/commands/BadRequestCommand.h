#ifndef BAD_REQUEST_COMMAND_H
#define BAD_REQUEST_COMMAND_H

#include "../interfaces/ICommand.h"
#include "../interfaces/IOutputWriter.h"

class BadRequestCommand : public ICommand {
private:
    IOutputWriter& output_writer;

public:
    // Creates a command for bad requests.
    BadRequestCommand(IOutputWriter& output_writer);

    // Executes the bad request response.
    void execute() override;
};

#endif
