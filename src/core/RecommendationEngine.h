#ifndef RECOMMENDATION_ENGINE_H
#define RECOMMENDATION_ENGINE_H

#include "../interfaces/IRecommender.h"

using namespace std;

class RecommendationEngine : public IRecommender {
public:

     /** Calculates recommendations products using the similarity algorithm.
     * @param user_id The Id of the user receiving the recommendations.
     * @param product_id The Id of the product currently being watched.
     * @param user_products A map representing the products that they watched of all users.
     * @return A vector of recommended productIds, sorted by total relevance.
     */
    vector<string> recommend(
        const string& user_id,
        const string& product_id,
        const map<string, set<string>>& user_products
    ) override;
  

     /** Calculates similarity scores based on common products.
     * @param target_id User to compare.
     * @param user_products Map of users and their purchased product sets.
     * @return Map of user Ids to their common product counts.
     */
    map<string, int> calculateSimilarityScores(
        const string& target_id, 
        const map<string, set<string>>& user_products
    );


     /** Calculate total relevance of each product.
     * @param target_user_id User to compare.
     * @param target_user_id Product to compare.
     * @param similar_scores Map of users who watched the specific product_id.
     * @param user_products Map of users and their product watched.
     * @return Map of user and their calculated relevance scores.
     */
    map<string, int> calculateTotalRelevance(
        const string& target_user_id, 
        const string& target_product_id,
        const map<string, int>& similar_scores, 
        const map<string, set<string>>& user_products
    );


     /** Sorts products by total relevance and returns the top N recommendations.
     * @param total_relevance Map of productId and their relevance scores.
     * @param top_n Number of recommendations to return, default by 10.
     * @return Vector of the most recommended products.
     */
    std::vector<string> getTopRecommendations(
        const std::map<string, int>& total_relevance,
        int top_n = 10
    );

    private:

    /** Helper for top recommendations sorting. Score DESC then Id ASC
    * @param a A pair consisting of <productId, total_relevance>.
    * @param b B pair consisting of <productId, total_relevance>.
    * @return TRUE if 'a' should come before 'b'.
    */
    static bool compareProducts(
        const std::pair<string, int>& a,
        const std::pair<string, int>& b
    );
};

#endif
