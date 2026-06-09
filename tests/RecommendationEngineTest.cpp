#include <gtest/gtest.h>
#include "../src/core/RecommendationEngine.h"
#include <map>
#include <set>
#include <string>

// 1. Similarity Score Calculation Test

// 1.1 Similarity Score
TEST(RecommendationEngineTest, SimilarityScoreTest1) {
    RecommendationEngine engine;

    // Create a data structure user_data
    std::map<std::string, std::set<std::string>> user_data;

    // Initialize users product
    user_data["u1"] = {"p100", "p101", "p102", "p103"};
    user_data["u2"] = {"p101", "p103", "p105", "p107", "p109"};

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores("u1", user_data);

    // Verify User 2 has 2 shared products (p101, p103)
    EXPECT_EQ(scores["u2"], 2);
}

// 1.2 Similarity Score
TEST(RecommendationEngineTest, SimilarityScoreTest2) {
    RecommendationEngine engine;

    // Create a data structure user_data
    std::map<std::string, std::set<std::string>> user_data;

    // Initialize users product
    user_data["u1"] = {"p100", "p101", "p102"}; // Target user
    user_data["u2"] = {"p105", "p106"}; // 0 common product
    user_data["u3"] = {"p101", "p103", "p104"}; // 1 common product
    user_data["u4"] = {"p100", "p101", "p102"}; // 3 common product

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores("u1", user_data);

    // Verify data
    EXPECT_EQ(scores["u3"], 1);
    EXPECT_EQ(scores["u4"], 3);
    EXPECT_EQ(scores.count("u2"), 0);
}

// 1.3 Target user not exist
TEST(RecommendationEngineTest, TargetUserNotExist) {
    RecommendationEngine engine;

    // Create a data structure user_data
    std::map<std::string, std::set<std::string>> user_data;

    // Initialize users product
    user_data["u2"] = {"p100", "p101"};

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores("u1", user_data);

    // Verify data
    EXPECT_TRUE(scores.empty());
}

// 1.4 Target user has no products
TEST(RecommendationEngineTest, TargetUserHasNoProducts) {
    RecommendationEngine engine;

    // Create a data structure user_data
    std::map<std::string, std::set<std::string>> user_data;

    // Initialize users product
    user_data["u1"] = {};
    user_data["u2"] = {"p100", "p101"};

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores("u1", user_data);

    // Verify data
    EXPECT_TRUE(scores.empty());
}

// 1.5 No common products
TEST(RecommendationEngineTest, NoCommonProducts) {
    RecommendationEngine engine;

    // Create a data structure user_data
    std::map<std::string, std::set<std::string>> user_data;

    // Initialize users product
    user_data["u1"] = {"p100", "p101", "p102"};
    user_data["u2"] = {"p103", "p104", "p105"};
    user_data["u3"] = {"p106", "p107", "p108"};

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores("u1", user_data);

    // Verify data
    EXPECT_TRUE(scores.empty());
}

// 1.6 not calculate similarity of a user with themselves
TEST(RecommendationEngineTest, NotCompareUserWithSelf) {
    RecommendationEngine engine;

    // Create a data structure user_data
    std::map<std::string, std::set<std::string>> user_data;

    // Initialize users product
    user_data["u1"] = {"p100", "p101"};

    // Calculate similarity scores for User 1
    auto scores = engine.calculateSimilarityScores("u1", user_data);

    // Verify data
    EXPECT_EQ(scores.count("u1"), 0);
}

// 2. Scoring Products

// 2.1 Calculate total relevance based on user weights
TEST(RecommendationEngineTest, CalculateScoresBasedOnWeights) {
    RecommendationEngine engine;
    std::string target_user_id = "u1";
    std::string target_product_id = "p0";

    // Initialize users weight
    std::map<std::string, int> similar_score = {{"u2", 5}, {"u3", 2}};

    // Initialize product watched
    std::map<std::string, std::set<std::string>> products_watched;
    products_watched["u1"] = {"p100", "p101"};
    products_watched["u2"] = {"p101", "p102", "p103"};
    products_watched["u3"] = {"p102", "p104"};

    // Calculate the total relevance
    auto total_relevance = engine.calculateTotalRelevance(target_user_id, target_product_id, similar_score, products_watched);

    // Verify data
    EXPECT_EQ(total_relevance["p102"], 7);
    EXPECT_EQ(total_relevance["p103"], 5);
    EXPECT_EQ(total_relevance.count("p101"), 0);
}

// 2.2 Check the high weight contribute more than low weight
TEST(RecommendationEngineTest, HighWeight) {
    RecommendationEngine engine;
    std::string target_user_id = "u1";
    std::string target_product_id = "p0";

    // Initialize users weight
    std::map<std::string, int> similar_score = {{"u2", 6}, {"u3", 2}};

    // Initialize product watched
    std::map<std::string, std::set<std::string>> products_watched;
    products_watched["u1"] = {};
    products_watched["u2"] = {"p101"};
    products_watched["u3"] = {"p102"};

    // Calculate the total relevance
    auto total_relevance = engine.calculateTotalRelevance(target_user_id, target_product_id, similar_score, products_watched);

    // Verify data
    EXPECT_GT(total_relevance["p101"], total_relevance["p102"]);
}

// 2.4 No product to recommend
TEST(RecommendationEngineTest, NoProductToRecomend) {
    RecommendationEngine engine;
    std::string target_user_id = "u1";
    std::string target_product_id = "p0";

    // Initialize users weight
    std::map<std::string, int> similar_score = {{"u2", 5}};

    // Initialize product watched
    std::map<std::string, std::set<std::string>> products_watched;
    products_watched["u1"] = {"p100", "p101"};
    products_watched["u2"] = {"p101"};

    // Calculate the total relevance
    auto total_relevance = engine.calculateTotalRelevance(target_user_id, target_product_id, similar_score, products_watched);

    // Verify data
    EXPECT_TRUE(total_relevance.empty());
}

// 2.5 No similar users
TEST(RecommendationEngineTest, NoSimilarUser) {
    RecommendationEngine engine;
    std::string target_user_id = "u1";
    std::string target_product_id = "p0";

    // Initialize users weight
    std::map<std::string, int> similar_score = {};

    // Initialize product watched
    std::map<std::string, std::set<std::string>> products_watched;
    products_watched["u1"] = {"p100", "p101"};
    products_watched["u2"] = {"p102"};

    // Calculate the total relevance
    auto total_relevance = engine.calculateTotalRelevance(target_user_id, target_product_id, similar_score, products_watched);

    // Verify data
    EXPECT_TRUE(total_relevance.empty());
}

// 3. Top recommendation

// 3.1 Sort products by relevance score and then by Id
TEST(RecommendationEngineTest, SortTopRecommendation) {
    RecommendationEngine engine;
    
    // Initialize total relevance
    std::map<std::string, int> total_relevance;
    total_relevance["p100"] = 5;
    total_relevance["p101"] = 10;
    total_relevance["p102"] = 5;
    total_relevance["p103"] = 2;

    // Get the top 3 recommendations
    std::vector<std::string> top_recommendations =  engine.getTopRecommendations(total_relevance, 3);

    // Verify size top recommendation
    ASSERT_EQ(top_recommendations.size(), 3);

    // Verify order of top recommendations
    EXPECT_EQ(top_recommendations[0], "p101");
    EXPECT_EQ(top_recommendations[1], "p100");
    EXPECT_EQ(top_recommendations[2], "p102");
}

// 3.2 Requesting more products than available
TEST(RecommendationEngineTest, RequestMoreThanAvailable) {
    RecommendationEngine engine;
    
    // Initialize total relevance
    std::map<std::string, int> total_relevance;
    total_relevance["p100"] = 5;
    total_relevance["p101"] = 10;

    // Get the top 10 recommendations
    std::vector<std::string> top_recommendations =  engine.getTopRecommendations(total_relevance, 10);

    // Verify size top recommendation
    ASSERT_EQ(top_recommendations.size(), 2);

    // Verify order of top recommendations
    EXPECT_EQ(top_recommendations[0], "p101");
}
