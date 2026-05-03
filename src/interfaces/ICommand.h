#ifndef ICOMMAND_H
#define ICOMMAND_H

class ICommand {
public:
    virtual ~ICommand() = default;

    /**
     * Runs the command.
     */
    virtual void execute() = 0;
};

#endif