#include "core/Application.h"
#include "core/CommandParser.h"
#include "core/ProductRepository.h"
#include "core/RecommendationEngine.h"
#include "io/ConsoleInputReader.h"
#include "io/ConsoleOutputWriter.h"
#include "storage/FileStorage.h"

using namespace std;

int main() {

    // Initialize storage with file path
    FileStorage storage("data/data.txt");

    // Inject storage into the repository to handle data presistence
    ProductRepository repository(storage);

    // Initialize core system components
    RecommendationEngine recommender;
    ConsoleInputReader input_reader;
    ConsoleOutputWriter output_writer;

    // Load existing data from file into memory
    repository.load();

    // Initialize a command parser
    CommandParser command_parser(repository, recommender, output_writer, storage);

    // Initialize the main application
    Application app(input_reader, command_parser, repository);
    
    // Run the application main command loop
    app.run();

    return 0;
}