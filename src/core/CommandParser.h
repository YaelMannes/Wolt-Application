#ifndef COMMAND_PARSER_H
#define COMMAND_PARSER_H

#include "../interfaces/ICommandParser.h"
#include "../interfaces/IRecommender.h"
#include "../interfaces/IOutputWriter.h"
#include "../interfaces/IStorage.h"
#include "ProductRepository.h"

using namespace std;

class CommandParser : public ICommandParser {
private:
    ProductRepository& repository;
    IRecommender& recommender;
    IOutputWriter& output_writer;
    IStorage& storage;

public:
    // Creates a parser that can build command objects using system dependencies.
    CommandParser(
        ProductRepository& repository,
        IRecommender& recommender,
        IOutputWriter& output_writer,
        IStorage& storage
    );

    // Parses input into AddCommand, RecommendCommand, HelpCommand, or nullptr.
    unique_ptr<ICommand> parse(const string& input) override;
};

#endif