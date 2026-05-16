#include "network/SocketOutputWriter.h"

#include <gtest/gtest.h>
#include <sys/socket.h>
#include <unistd.h>

#include <string>

using namespace std;

TEST(SocketOutputWriterTest, WriteLineSendsMessageWithNewline) {
    int sockets[2];

    // Create two connected sockets for testing.
    ASSERT_EQ(socketpair(AF_UNIX, SOCK_STREAM, 0, sockets), 0);

    SocketOutputWriter writer(sockets[0]);

    // Send a message through the socket.
    writer.write_line("201 Created");

    char buffer[100];

    ssize_t bytes_read = recv(sockets[1], buffer, sizeof(buffer), 0);

    ASSERT_GT(bytes_read, 0);

    string result(buffer, bytes_read);

    EXPECT_EQ(result, "201 Created\n");

    close(sockets[0]);
    close(sockets[1]);
}