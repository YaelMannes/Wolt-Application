#include "core/Application.h"
#include "core/CommandParser.h"
#include "core/ProductRepository.h"
#include "core/RecommendationEngine.h"
#include "io/ConsoleInputReader.h"
#include "io/ConsoleOutputWriter.h"
#include "interfaces/IStorage.h"

using namespace std;

// Temporary storage until FileStorage is implemented
class InMemoryStorage : public IStorage {
public:
    map<int, set<int>> load_data() override {
        return {};
    }

    void save_data(const map<int, set<int>>& user_products) override {
        // do nothing
    }
};

int main() {
    InMemoryStorage storage;
    ProductRepository repository(storage);

    RecommendationEngine recommender;

    ConsoleInputReader input_reader;
    ConsoleOutputWriter output_writer;

    CommandParser command_parser(repository, recommender, output_writer);

    Application app(input_reader, command_parser, repository);
    app.run();

    return 0;
}