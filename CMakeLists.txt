cmake_minimum_required(VERSION 3.14)

project(Wolt_Project)

# Use C++17
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Include src directory for headers
include_directories(src)

#Collect source files
file(GLOB_RECURSE SRC_FILES src/*.cpp)

#Main program
add_executable(recommendation_system ${SRC_FILES})

#GoogleTest setup
include(FetchContent)

FetchContent_Declare(
  googletest
  URL https://github.com/google/googletest/archive/03597a01ee50ed33e9dfd640b249b4be3799d395.zip
)

set(gtest_force_shared_crt ON CACHE BOOL "" FORCE)
FetchContent_MakeAvailable(googletest)

#Collect test files
file(GLOB_RECURSE TEST_FILES tests/*.cpp)

#Test executable
add_executable(runTests ${TEST_FILES})

target_link_libraries(runTests gtest_main)

#Enable testing
enable_testing()
include(GoogleTest)
gtest_discover_tests(runTests)