#include <gtest/gtest.h>
#include "../src/core/RecommendationEngine.h"
//#include "../src/core/RecommendationEngine.cpp"
#include <map>
#include <set>

// Similarity Score Test 1.
TEST(RecommendationEngineTest, SimilarityScoreTest1) {
    RecommendationEngine engine;

    // Create a data structure user_data
    std::map<int, std::set<int>> user_data;

    // Initialize users product
    user_data[1] = {100, 101, 102, 103};
    user_data[2] = {101, 103, 105, 107, 109};

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores(1, user_data);

    // Verify User 2 has 2 shared products (101, 103)
    EXPECT_EQ(scores[2], 2);
}

// Similarity Score Test 2.
TEST(RecommendationEngineTest, SimilarityScoreTest2) {
    RecommendationEngine engine;

    // Create a data structure user_data
    std::map<int, std::set<int>> user_data;

    // Initialize users product
    user_data[1] = {100, 101, 102}; // Target user
    user_data[2] = {105, 106}; // 0 common product
    user_data[3] = {101, 103, 104}; // 1 common product
    user_data[4] = {100, 101, 102}; // 3 commmon product

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores(1, user_data);

    // Verify data
    EXPECT_EQ(scores[3], 1);
    EXPECT_EQ(scores[4], 3);
    EXPECT_EQ(scores.count(2), 0);
}

// Similarity Score Test 3 - Target user not exist.
TEST(RecommendationEngineTest, TargetUserNotExist) {
    RecommendationEngine engine;

    // Create a data structure user_data
    std::map<int, std::set<int>> user_data;

    // Initialize users product
    user_data[2] = {100, 101};

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores(1, user_data);

    // Verify data
    EXPECT_TRUE(scores.empty());
}

// Similarity Score Test 4 - Target user has no products
TEST(RecommendationEngineTest, TargetUserHasNoProducts) {
    RecommendationEngine engine;

    // Create a data structure user_data
    std::map<int, std::set<int>> user_data;

    // Initialize users product
    user_data[1] = {};
    user_data[2] = {100, 101};

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores(1, user_data);

    // Verify data
    EXPECT_TRUE(scores.empty());
}

// Similarity Score Test 5 - No common products
TEST(RecommendationEngineTest, NoCommonProducts) {
    RecommendationEngine engine;

    // Create a data structure user_data
    std::map<int, std::set<int>> user_data;

    // Initialize users product
    user_data[1] = {100, 101, 102};
    user_data[2] = {103, 104, 105};
    user_data[3] = {106, 107, 108};

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores(1, user_data);

    // Verify data
    EXPECT_TRUE(scores.empty());
}

// Similarity Score Test 6 - not calculate similarity of a user with themselves.
TEST(RecommendationEngineTest, NotCompareUserWithSelf) {
    RecommendationEngine engine;

    // Create a data structure user_data
    std::map<int, std::set<int>> user_data;

    // Initialize users product
    user_data[1] = {100, 101};

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores(1, user_data);

    // Verify data
    EXPECT_EQ(scores.count(1), 0);
}
