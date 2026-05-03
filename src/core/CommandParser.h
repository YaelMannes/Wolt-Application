#ifndef COMMAND_PARSER_H
#define COMMAND_PARSER_H

#include "../interfaces/ICommandParser.h"
#include "../interfaces/IRecommender.h"
#include "../interfaces/IOutputWriter.h"
#include "../interfaces/IStorage.h"
#include "ProductRepository.h"

using namespace std;
/**
 * Parses user input and creates the matching command.
 * 
 * Gets a string from the user and returns the correct command object
 * (like AddCommand, RecommendCommand, or HelpCommand).
 */
class CommandParser : public ICommandParser {
private:
    ProductRepository& repository;
    IRecommender& recommender;
    IOutputWriter& output_writer;
    IStorage& storage;

public:
    /**
     * Creates a CommandParser with all the needed dependencies.
     * 
     * @param repository The repository that holds the data.
     * @param recommender The recommendation algorithm.
     * @param output_writer Used to print output.
     * @param storage Used for saving/loading data.
     */
    CommandParser(
        ProductRepository& repository,
        IRecommender& recommender,
        IOutputWriter& output_writer,
        IStorage& storage
    );

    /**
     * Converts the input string into a command.
     * 
     * @param input The user input.
     * @return A command object, or nullptr if the input is invalid.
     */
    unique_ptr<ICommand> parse(const string& input) override;
};

#endif