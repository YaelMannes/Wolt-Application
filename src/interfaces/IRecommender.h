#ifndef IRECOMMENDER_H
#define IRECOMMENDER_H

#include <vector>
#include <map>
#include <set>
#include <string>

using namespace std;

class IRecommender {
public:
    virtual ~IRecommender() = default;

    /** Calculates N recommended products for a user and product.
     * @param user_id The Id of the user receiving the recommendations.
     * @param product_id The Id of the product currently being watched.
     * @param user_products A map representing the products that they watched of all users.
     * @return A vector of recommended productIds, sorted by total relevance.
     */
    virtual vector<string> recommend(
        const string& user_id,
        const string& product_id,
        const map<string, set<string>>& user_products
    ) = 0;
};

#endif