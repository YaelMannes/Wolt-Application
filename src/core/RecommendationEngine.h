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
};

#endif