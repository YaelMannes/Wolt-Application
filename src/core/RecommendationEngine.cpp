#include "RecommendationEngine.h"
#include <vector>
#include <map>
#include <set>

using namespace std;

vector<int> RecommendationEngine::recommend(int user_id, int product_id,
                                            const map<int, 
                                            set<int>>& user_products) {
    
    // TO DO
    
    return {};
}


// Calculates similarity scores based on common products.
map<int, int> RecommendationEngine::calculateSimilarityScores(int target_id, 
                                                              const map<int,set<int>>& user_products) {
    // Create a data structure scores.
    map<int, int> scores;
  
    // Check if the target user exists in the data
    if (user_products.find(target_id) == user_products.end()) 
        return scores;

    // Get the set of products belonging to the target user
    const auto& target_set = user_products.at(target_id);

    // Compare product sets with other users
    for (const auto& [user_id, products] : user_products) {
        // Skip if userId is the target
        if (user_id == target_id) 
            continue;

        // Count products that appear in both users sets
        int common_count = 0;
        for (int product : products) {
            if (target_set.count(product)) {
                common_count++;
            }
        }
        
        // Add to scores if there is at least one common product
        if (common_count > 0) {
            scores[user_id] = common_count;
        }
    }
  
    return scores;
}

map<int, int> calculateTotalRelevance(int target_id, 
                                           const map<int, int>& similar_scores, 
                                           const map<int, set<int>>& user_products) {

    // TO DO


                                           }
