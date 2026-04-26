#ifndef ICOMMAND_H
#define ICOMMAND_H

class ICommand {
public:
    virtual ~ICommand() = default;

    // Executes the command logic.
    virtual void execute() = 0;
};

#endif