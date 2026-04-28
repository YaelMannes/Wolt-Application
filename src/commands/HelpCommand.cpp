#ifndef HELP_COMMAND_CPP
#define HELP_COMMAND_CPP

#include "HelpCommand.h"
#include <iostream>

HelpCommand::HelpCommand(IOutputWriter& writer) : output_writer(writer) {}

void HelpCommand::execute() {
    // empty for now (RED stage)
}

#endif