#include <gtest/gtest.h>
#include "../src/core/RecommendationEngine.h"
#include <map>
#include <set>

// 1. Similarity Score Calculation Test

// 1.1 Similarity Score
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

// 1.2 Similarity Score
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

// 1.3 Target user not exist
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

// 1.4 Target user has no products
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

// 1.5 No common products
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

// 1.6 not calculate similarity of a user with themselves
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

// 2. Scoring Products

// 2.1 Calculate total relevance based on user weights
TEST(RecommendationEngineTest, CalculateScoresBasedOnWeights) {
    RecommendationEngine engine;
    int target_user_id = 1;
    int target_product_id = 0;

    // Initialize users weight
    std::map<int, int> similar_score = {{2,5}, {3,2}};

    // Initialize product watched
    std::map<int, std::set<int>> products_watched; 
    products_watched[1] = {100, 101};
    products_watched[2] = {101, 102, 103};
    products_watched[3] = {102, 104};

    // Calculate the total relevance
    auto total_relevance = engine.calculateTotalRelevance(target_user_id,target_product_id, similar_score, products_watched);

    // Verify data
    EXPECT_EQ(total_relevance[102], 7);
    EXPECT_EQ(total_relevance[103], 5);
    EXPECT_EQ(total_relevance.count(101), 0);
}

// 2.2 Check the high weight contribute more than low weight
TEST(RecommendationEngineTest, HighWeight) {
    RecommendationEngine engine;
    int target_user_id = 1;
    int target_product_id = 0;

    // Initialize users weight
    std::map<int, int> similar_score = {{2,6}, {3,2}};

    // Initialize product watched
    std::map<int, std::set<int>> products_watched; 
    products_watched[1] = {};
    products_watched[2] = {101};
    products_watched[3] = {102};

    // Calculate the total relevance
    auto total_relevance = engine.calculateTotalRelevance(target_user_id,target_product_id, similar_score, products_watched);

    // Verify data
    EXPECT_GT(total_relevance[101], total_relevance[102]);
}

// 2.4 No product to recommend
TEST(RecommendationEngineTest, NoProductToRecomend) {
    RecommendationEngine engine;
    int target_user_id = 1;
    int target_product_id = 0;

    // Initialize users weight
    std::map<int, int> similar_score = {{2,5}};

    // Initialize product watched
    std::map<int, std::set<int>> products_watched; 
    products_watched[1] = {100, 101};
    products_watched[2] = {101};

    // Calculate the total relevance
    auto total_relevance = engine.calculateTotalRelevance(target_user_id,target_product_id, similar_score, products_watched);

    // Verify data
    EXPECT_TRUE(total_relevance.empty());
}

// 2.5 No similar users
TEST(RecommendationEngineTest, NoSimilarUser) {
    RecommendationEngine engine;
    int target_user_id = 1;
    int target_product_id = 0;

    // Initialize users weight
    std::map<int, int> similar_score = {};

    // Initialize product watched
    std::map<int, std::set<int>> products_watched; 
    products_watched[1] = {100, 101};
    products_watched[2] = {102};

    // Calculate the total relevance
    auto total_relevance = engine.calculateTotalRelevance(target_user_id,target_product_id, similar_score, products_watched);

    // Verify data
    EXPECT_TRUE(total_relevance.empty());
}

// 3. Top recommendation

// 3.1 Sort products by relevance score and then by Id
TEST(RecommendationEngineTest, SortTopRecommendation) {
    RecommendationEngine engine;
    
    // Initialize total relevance
    std::map<int, int> total_relevance;
    total_relevance[100] = 5; 
    total_relevance[101] = 10;
    total_relevance[102] = 5;
    total_relevance[103] = 2;

    // Get the top 3 recommendations
    std::vector<int> top_recommendations =  engine.getTopRecommendations(total_relevance, 3);

    // Verify size top recommendation
    ASSERT_EQ(top_recommendations.size(), 3);

    // Verify order of top recommendations
    EXPECT_EQ(top_recommendations[0], 101);
    EXPECT_EQ(top_recommendations[1], 100);
    EXPECT_EQ(top_recommendations[2], 102);
}

// 3.2 Requesting more products than available
TEST(RecommendationEngineTest, RequestMoreThanAvailable) {
    RecommendationEngine engine;
    
    // Initialize total relevance
    std::map<int, int> total_relevance;
    total_relevance[100] = 5;
    total_relevance[101] = 10;

    // Get the top 10 recommendations
    std::vector<int> top_recommendations =  engine.getTopRecommendations(total_relevance, 10);

    // Verify size top recommendation
    ASSERT_EQ(top_recommendations.size(), 2);

    // Verify order of top recommendations
    EXPECT_EQ(top_recommendations[0], 101);
}
