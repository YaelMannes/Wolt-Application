#include "RecommendationEngine.h"
#include <vector>
#include <map>
#include <set>

std::vector<int> RecommendationEngine::recommend(int user_id, int product_id,
                                                  const std::map<int, 
                                                  std::set<int>>& user_products) {
    
    // TO DO
    
    return {};
}

std::map<int, int> RecommendationEngine::calculateSimilarityScores(int target_id, 
                                                                   const std::map<int,
                                                                   std::set<int>>& user_products) {
    std::map<int, int> scores;

    // TO DO
    
    return scores;
}
