#include "network/SocketInputReader.h"

#include <gtest/gtest.h>
#include <sys/socket.h>
#include <unistd.h>

#include <string>

using namespace std;

TEST(SocketInputReaderTest, ReadLineReturnsMessageUntilNewline) {
    int sockets[2];

    // Create two connected sockets for testing.
    ASSERT_EQ(socketpair(AF_UNIX, SOCK_STREAM, 0, sockets), 0);

    SocketInputReader reader(sockets[0]);

    string message = "POST 1 2 3\n";

    // Send a message through one socket.
    send(sockets[1], message.c_str(), message.size(), 0);

    // Read the message from the other socket.
    string result = reader.read_line();

    EXPECT_EQ(result, "POST 1 2 3");

    close(sockets[0]);
    close(sockets[1]);
}