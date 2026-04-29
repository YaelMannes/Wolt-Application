#ifndef RECOMMENDATION_ENGINE_H
#define RECOMMENDATION_ENGINE_H

#include "../interfaces/IRecommender.h"

using namespace std;

class RecommendationEngine : public IRecommender {
public:
    // Calculates recommendations using the similarity algorithm.
    vector<int> recommend(
        int user_id,
        int product_id,
        const map<int, set<int>>& user_products
    ) override;
  

     /* Calculates similarity scores based on common products.
     * @param target_id User to compare.
     * @param user_products Map of users and their purchased product sets.
     * @return Map of user Ids to their common product counts.
     */
    map<int, int> calculateSimilarityScores(
        int target_id, 
        const map<int, set<int>>& user_products
    );


     /* Calculate total relevance of each product.
     * @param target_id User to compare.
     * @param user_products Map of users and their product watched.
     * @return Map of user and their calculated relevance scores.
     */
    map<int, int> calculateTotalRelevance(
        int target_id, 
        const map<int, int>& similar_scores, 
        const map<int, set<int>>& user_products
    );


     /* Sorts products by total relevance and returns the top N recommendations.
     * @param total_relevance Map of productId and their relevance scores.
     * @param top_n Number of recommendations to return, default by 10.
     * @return Vector of the most recommended product.
     */
    std::vector<int> getTopRecommendations(
        const std::map<int, int>& total_relevance,
        int top_n = 10
    );
};

#endif
