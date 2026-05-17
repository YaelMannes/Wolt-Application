#include "network/TcpServer.h"
#include "interfaces/IClientHandler.h"

#include <gtest/gtest.h>

#include <arpa/inet.h>
#include <netinet/in.h>
#include <signal.h>
#include <sys/socket.h>
#include <sys/wait.h>
#include <unistd.h>

#include <cstring>
#include <string>

using namespace std;

class FakeClientHandler : public IClientHandler {
public:
    // Sends a simple response to prove that the handler was called.
    void handle_client(int client_socket) override {
        string message = "handled\n";
        send(client_socket, message.c_str(), message.size(), 0);
    }
};

TEST(TcpServerTest, StartAcceptsClientAndCallsHandler) {
    int port = 5556;

    // Create a separate process for the server.
    pid_t pid = fork();

    ASSERT_GE(pid, 0);

    if (pid == 0) {
        FakeClientHandler handler;
        TcpServer server(port, handler);

        // Start the server in the child process.
        server.start();

        _exit(0);
    }

    // Give the server time to start listening.
    sleep(1);

    // Create a client socket for the test.
    int client_socket = socket(AF_INET, SOCK_STREAM, 0);
    ASSERT_GE(client_socket, 0);

    // Configure the server address for localhost.
    sockaddr_in server_address{};
    server_address.sin_family = AF_INET;
    server_address.sin_port = htons(port);
    inet_pton(AF_INET, "127.0.0.1", &server_address.sin_addr);

    // Connect the test client to the server.
    ASSERT_EQ(
        connect(client_socket, (sockaddr*)&server_address, sizeof(server_address)),
        0
    );

    char buffer[100] = {0};

    // Read the response sent by the fake handler.
    ssize_t bytes_read = recv(client_socket, buffer, sizeof(buffer), 0);

    ASSERT_GT(bytes_read, 0);

    string result(buffer, bytes_read);

    // If this passes, the server accepted the client and called the handler.
    EXPECT_EQ(result, "handled\n");

    // Close the client socket.
    close(client_socket);

    // Stop the server process.
    kill(pid, SIGTERM);
    waitpid(pid, nullptr, 0);
}