#include "CommandParser.h"
#include "../commands/HelpCommand.h"
#include "../commands/AddCommand.h"
#include "../commands/RecommendCommand.h"

#include <sstream>
#include <vector>
#include <set>

using namespace std;

// Constructor- injects dependencies
CommandParser::CommandParser(
    ProductRepository& repository,
    IRecommender& recommender,
    IOutputWriter& output_writer,
    IStorage& storage
) : repository(repository),
    recommender(recommender),
    output_writer(output_writer),
    storage(storage) {
}

// Parses user input and creates the correct command object
unique_ptr<ICommand> CommandParser::parse(const string& input) {

    // Reject input containing tabs (only spaces are allowed)
    if (input.find('\t') != string::npos) {
        return nullptr;
    }

    // Split input into tokens
    stringstream ss(input);
    vector<string> parts;
    string word;

    while (ss >> word) {
        parts.push_back(word);
    }

    // Reject empty input
    if (parts.empty()) {
        return nullptr;
    }

    // Handle "help" command
    if (parts[0] == "help") {
        // "help" must not have arguments
        if (parts.size() != 1) {
            return nullptr;
        }

        return make_unique<HelpCommand>(output_writer);
    }

    // Handle "add" command
    if (parts[0] == "add") {
        // Must have at least: add <user_id> <product_id>
        if (parts.size() < 3) {
            return nullptr;
        }

        int user_id = stoi(parts[1]);
        set<int> product_ids;

        // Convert all remaining arguments to product IDs
        for (size_t i = 2; i < parts.size(); i++) {
            product_ids.insert(stoi(parts[i]));
        }

        return make_unique<AddCommand>(repository, user_id, product_ids, storage);
    }

    // Handle "recommend" command
    if (parts[0] == "recommend") {
        // Must have exactly: recommend <user_id> <product_id>
        if (parts.size() != 3) {
            return nullptr;
        }

        int user_id = stoi(parts[1]);
        int product_id = stoi(parts[2]);

        return make_unique<RecommendCommand>(
            repository,
            recommender,
            output_writer,
            user_id,
            product_id
        );
    }

    // Unknown command- invalid
    return nullptr;
}
