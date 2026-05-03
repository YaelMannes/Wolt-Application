#ifndef IRECOMMENDER_H
#define IRECOMMENDER_H

#include <vector>
#include <map>
#include <set>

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
    virtual vector<int> recommend(
        int user_id,
        int product_id,
        const map<int, set<int>>& user_products
    ) = 0;
};

#endif