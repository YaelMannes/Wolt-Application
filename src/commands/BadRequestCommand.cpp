#include "BadRequestCommand.h"

BadRequestCommand::BadRequestCommand(IOutputWriter& output_writer) 
    : output_writer(output_writer) {}

// Print bad request response for unrecognized or invalid command requests.
void BadRequestCommand::execute() {
    output_writer.write_line("400 Bad Request");
}
