#include <gtest/gtest.h>
#include "../src/core/RecommendationEngine.h"
#include "../src/core/RecommendationEngine.cpp"
#include <map>
#include <set>

// Similarity Score Test
TEST(RecommendationEngineTest, SimilarityScoreTest) {
    RecommendationEngine engine;
    std::map<int, std::set<int>> user_data;

    // Initialize users product
    user_data[1] = {100, 101, 102, 103};
    user_data[2] = {101, 103, 105, 107, 109};

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores(1, user_data);

    // Verify User 2 has 2 shared products (101, 103)
    EXPECT_EQ(scores[2], 2);
}
