#ifndef BAD_REQUEST_COMMAND_H
#define BAD_REQUEST_COMMAND_H

#include "../interfaces/ICommand.h"
#include "../interfaces/IOutputWriter.h"

/** 
 * Command responsible for handling unrecognized or invalid command requests.
 *
 */
class BadRequestCommand : public ICommand {
private:
    IOutputWriter& output_writer;

public:
    
    /**
     * Constructs a bad request command.
     * 
     * @param output_writer Reference to the output writer used to print results.
     */
    BadRequestCommand(IOutputWriter& output_writer);

    /**
     * Executes the bad request command.
     */
    void execute() override;
};

#endif
