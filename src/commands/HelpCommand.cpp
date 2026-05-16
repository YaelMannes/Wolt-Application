#include "HelpCommand.h"
#include <iostream>

HelpCommand::HelpCommand(IOutputWriter& writer) : output_writer(writer) {}

/** 
 * Command responsible for displaying the list of available commands and their expected arguments.
 */
void HelpCommand::execute() {
    output_writer.write_line("DELETE, arguments: [userid] [productid1] [productid2] ...");
    output_writer.write_line("GET, arguments: [userid] [productid]");
    output_writer.write_line("PATCH, arguments: [userid] [productid1] [productid2] ...");
    output_writer.write_line("POST, arguments: [userid] [productid1] [productid2] ...");
    output_writer.write_line("HELP");
}
