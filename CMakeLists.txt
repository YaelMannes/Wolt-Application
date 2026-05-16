cmake_minimum_required(VERSION 3.14)

project(Wolt_Project)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

include_directories(src)

# Collect source files (excluding main.cpp)
file(GLOB_RECURSE SRC_FILES 
     src/core/*.cpp
     src/commands/*.cpp
     src/storage/*.cpp
     src/io/*.cpp
     src/network/*.cpp

    )

# Build as library so both main and tests can link it
add_library(recommendation_lib ${SRC_FILES})

# Main program
add_executable(recommendation_system src/main.cpp)
target_link_libraries(recommendation_system recommendation_lib)

# GoogleTest setup
include(FetchContent)
FetchContent_Declare(
  googletest
  URL https://github.com/google/googletest/archive/03597a01ee50ed33e9dfd640b249b4be3799d395.zip
)
set(gtest_force_shared_crt ON CACHE BOOL "" FORCE)
FetchContent_MakeAvailable(googletest)

# Collect test files
file(GLOB_RECURSE TEST_FILES tests/*.cpp)

# Test executable
add_executable(runTests ${TEST_FILES})
target_link_libraries(runTests gtest_main recommendation_lib)

file(COPY ${CMAKE_SOURCE_DIR}/data DESTINATION ${CMAKE_BINARY_DIR})

# Enable testing
enable_testing()
include(GoogleTest)
gtest_discover_tests(runTests)
