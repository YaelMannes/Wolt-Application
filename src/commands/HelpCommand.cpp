// #ifndef HELP_COMMAND_CPP
// #define HELP_COMMAND_CPP

#include "HelpCommand.h"
#include <iostream>

HelpCommand::HelpCommand(IOutputWriter& writer) : output_writer(writer) {}

void HelpCommand::execute() {
    output_writer.write_line("add [userid] [productid1] [productid2] …");
    output_writer.write_line("recommend [userid] [productid]");
    output_writer.write_line("help");
}
// #endif
