import sys
import socket

def validate_arguments():

    # Check if the correct number of command line arguments is provided
    if len(sys.argv) != 3:
        print("Usage: python client.py <server_ip> <server_port>")
        sys.exit(1)
        
    ip_address = sys.argv[1]
    port_str = sys.argv[2]
    
    try:
        # Convert the port string to an integer and validate its range
        port_no = int(port_str)
        if port_no < 1 or port_no > 65535:
            raise ValueError()
    except ValueError:
        # Handle invalid integer format or out of bounds port numbers
        print(f"Error: invalid port_no {port_str}")
        sys.exit(1)
        
    return ip_address, port_no


def connect_to_server(ip_address, port_no):
    print(f"Connecting to server at {ip_address}:{port_no}...")
    
    try:
        # Create an AF_INET (IPv4), SOCK_STREAM (TCP) socket
        client_sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    except socket.error:
        print("error creating socket")
        sys.exit(1)
        
    try:
        # Establish the connection to the specified server address and port
        client_sock.connect((ip_address, port_no))
    except socket.error:
        print("error connecting to server")
        sys.exit(1)
        
    print("Connection established successfully!")
    return client_sock


def main():
    # Handle and validate command-line parameters
    ip_address, port_no = validate_arguments()
    
    # Initialize the socket variable outside the try block for broad visibility in 'finally'
    client_sock = None
    
    try:
        # Attempt to establish network initialization with the server
        client_sock = connect_to_server(ip_address, port_no)

        print("\nEnter commands (type 'exit' to quit):")

        # Interactive communication loop for parameter and command handling
        while True:
            # Read user input from the terminal and strip surrounding whitespaces
            command = input("> ").strip()
            if not command:
                continue
                
            # Send the command to the server. Append '\n' as a delimiter 
            # and encode the string into bytes using UTF-8
            client_sock.sendall((command + "\n").encode('utf-8'))
            
            # Check for the termination signal to break the loop
            if command.lower() == 'exit':
                break
                
            # Await the server's response and decode it back to a standard string
            response = client_sock.recv(4096).decode('utf-8')
            print(response, end="")
        
    finally:
        # Resource lifecycle management
        # Ensures the socket is closed and cleaned up under any circumstances
        if client_sock:
            client_sock.close()
            print("Socket closed safely. Resource lifecycle ended.")

if __name__ == "__main__":
    main()