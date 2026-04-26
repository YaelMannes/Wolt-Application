#ifndef IRECOMMENDER_H
#define IRECOMMENDER_H

#include <vector>
#include <map>
#include <set>

using namespace std;

class IRecommender {
public:
    virtual ~IRecommender() = default;

    // Returns up to 10 recommended product IDs for a user and product.
    virtual vector<int> recommend(
        int user_id,
        int product_id,
        const map<int, set<int>>& user_products
    ) = 0;
};

#endif