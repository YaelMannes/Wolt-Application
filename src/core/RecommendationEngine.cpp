#include "RecommendationEngine.h"
#include <algorithm>
#include <vector>
#include <map>
#include <set>

using namespace std;

// Calculates recommendations products using the similarity algorithm.
vector<string> RecommendationEngine::recommend(const string& user_id, const string& product_id,
    const map<string, set<string>>& user_products) {

    // Get similar scores for all users
    map<string, int> all_scores = calculateSimilarityScores(user_id, user_products);

    // Find only users who watched the specific product_id
    map<string, int> similar_user;
    for (const auto& [other_id, score] : all_scores) {
        auto user_iterator = user_products.find(other_id);
        if (user_iterator != user_products.end()) {
            if (user_iterator->second.count(product_id)) {
                similar_user[other_id] = score;
            }
        }
    }

    // Calculate total relevance
    map<string, int> total_relevance = calculateTotalRelevance(user_id, product_id, similar_user, user_products);

    // Return top 10 recommendations
    return getTopRecommendations(total_relevance, 10);
}


// Calculates similarity scores based on common products.
map<string, int> RecommendationEngine::calculateSimilarityScores(const string& target_id, 
    const map<string,set<string>>& user_products) {

    // Create a data structure scores.
    map<string, int> scores;
  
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
        for (const string& product : products) {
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

// Calculate total relevance of each product.
map<string, int> RecommendationEngine::calculateTotalRelevance(const string& target_user_id, 
    const string& target_product_id, 
    const map<string, int>& similar_scores, 
    const map<string, set<string>>& user_products) {

    // Initialize a map total relevance
    map<string, int> total_relevance;

    // Find the product watched of target user 
    auto target_product = user_products.find(target_user_id);

    // Check if the target products exists in the data
    if (target_product == user_products.end()) {
        return total_relevance;
    }
        
    // Create a reference to the the value of target products watched set
    const auto& target_products_watched = target_product->second;
    
    for (const auto& [user_id, product_weight] : similar_scores) {
        auto user_iterator = user_products.find(user_id);
        
        // Skip if similiar user has no products
        if (user_iterator == user_products.end()) {
            continue;
        }

        // Calculate for each product his total relevance
        for (const string& product_id : user_iterator->second) {
            if (product_id != target_product_id && target_products_watched.find(product_id) == target_products_watched.end()) {
                total_relevance[product_id] += product_weight;
            }
        }
    }

    return total_relevance;
}

// Get the top N recommendations.
vector<string> RecommendationEngine::getTopRecommendations(const map<string, int>& total_relevance, int top_n) {

    // Convert to vector to enable sorting by value
    vector<pair<string, int>> sorted_product(total_relevance.begin(), total_relevance.end());

    // Sort products by theit total relevance.
    sort(sorted_product.begin(), sorted_product.end(), compareProducts);

    vector<string> top_recommendations;

    // Extract only the top N products
    for (int i = 0; i < sorted_product.size() && i < top_n; i++) {
        top_recommendations.push_back(sorted_product[i].first);
    }

    return top_recommendations;
}

// Helper for top recommendations sorting. Score DESC then Id ASC
bool RecommendationEngine::compareProducts(const pair<string, int>& a, const pair<string, int>& b) {
    // Primary sort by score descending
    if (a.second != b.second) {
        return a.second > b.second;
    }
    
    // Secondary sort by Id ascending
    return a.first < b.first;
}
