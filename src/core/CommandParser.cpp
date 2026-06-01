#include "CommandParser.h"
#include "../commands/HelpCommand.h"
#include "../commands/PostCommand.h"
#include "../commands/PatchCommand.h"
#include "../commands/GetCommand.h"
#include "../commands/DeleteCommand.h"
#include "../commands/BadRequestCommand.h"

#include <sstream>
#include <vector>
#include <set>
#include <algorithm>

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

// Replace the letters of the word to uppercase letters
string toUpperCase(string s) {
    transform(s.begin(), s.end(), s.begin(), ::toupper);
    return s;
}

// Parses user input and creates the correct command object
unique_ptr<ICommand> CommandParser::parse(const string& input) {

    // Reject input containing tabs (only spaces are allowed)
    if (input.find('\t') != string::npos) {
        return make_unique<BadRequestCommand>(output_writer);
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
        return make_unique<BadRequestCommand>(output_writer);
    }

    // Make the first word uppercase
    word = toUpperCase(parts[0]);

    // Handle "help" command
    if (word == "HELP") {

        // "help" must not have arguments
        if (parts.size() != 1) {
            return make_unique<BadRequestCommand>(output_writer);
        }

        return make_unique<HelpCommand>(output_writer);
    }

    // Check if in the end of the first word have ','
    if (word.back() != ',') {
        return make_unique<BadRequestCommand>(output_writer);
    }

    // Remove ',' from the end of the first word
    word = toUpperCase(word.substr(0, word.size() - 1));

    // Check if the second word is "ARGUMENTS:"
    if (parts.size() < 2 || toUpperCase(parts[1]) != "ARGUMENTS:") {
        return make_unique<BadRequestCommand>(output_writer);
    }

    // Handle "POST" command
    if (word == "POST") {

        // Must have at least: 'POST, arguments: <user_id> <product_id> ...'
        if (parts.size() < 4) {
            return make_unique<BadRequestCommand>(output_writer);
        }

        try {
            int user_id = stoi(parts[2]);
            set<int> product_ids;

            // Convert all remaining arguments to productIds
            for (size_t i = 3; i < parts.size(); i++) {
                product_ids.insert(stoi(parts[i]));
            }

        return make_unique<PostCommand>(repository, user_id, product_ids, storage, output_writer);
        } catch(...) {

            // If did not get an int
            return make_unique<BadRequestCommand>(output_writer);
        }
    }

    // Handle "PATCH" command
    if (word == "PATCH") {

        // Must have at least: 'PATCH, arguments: <user_id> <product_id> ...'
        if (parts.size() < 4) {
            return make_unique<BadRequestCommand>(output_writer);
        }

        try {
            int user_id = stoi(parts[2]);
            set<int> product_ids;

            // Convert all remaining arguments to productIds
            for (size_t i = 3; i < parts.size(); i++) {
                product_ids.insert(stoi(parts[i]));
            }

            return make_unique<PatchCommand>(repository, user_id, product_ids, storage, output_writer);
        } catch(...) {

            // If did not get an int
            return make_unique<BadRequestCommand>(output_writer);
        }
    }

    // Handle "GET" command
    if (word == "GET") {

        // Must have exactly: 'GET, arguments: <user_id> <product_id>'
        if (parts.size() != 4) {
            return make_unique<BadRequestCommand>(output_writer);
        }

        try {
            int user_id = stoi(parts[2]);
            int product_id = stoi(parts[3]);

            return make_unique<GetCommand>(
                repository,
                recommender,
                output_writer,
                storage,
                user_id,
                product_id
            );
        } catch(...) {

            // If did not get an int
            return make_unique<BadRequestCommand>(output_writer);
        }
        
    }

    // Handle "DELETE" command
    if (word == "DELETE") {

        // Must have at least: 'DELETE, arguments: <user_id> <product_id> ...'
        if (parts.size() < 4) {
            return make_unique<BadRequestCommand>(output_writer);
        }

        try {
            int user_id = stoi(parts[2]);
            int current_product;
            set<int> product_ids;

            // Convert all remaining arguments to productIds
            for (size_t i = 3; i < parts.size(); i++) {
                current_product = stoi(parts[i]);
                auto product_exist = product_ids.insert(current_product);

                // Check if product already exist in productIds
                if (!product_exist.second) {
                    return make_unique<BadRequestCommand>(output_writer);;
                }
            }

            return make_unique<DeleteCommand>(repository, output_writer, storage, user_id, product_ids);
        } catch(...) {
 
            // If did not get an int
            return make_unique<BadRequestCommand>(output_writer);
        }
    }

    // Unknown command - invalid
    return make_unique<BadRequestCommand>(output_writer);
}
