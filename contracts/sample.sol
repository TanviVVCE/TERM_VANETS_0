// pragma solidity ^0.8.28;

// contract VehicleMessaging {
//     // Struct to store GPS coordinates
//     struct Coordinate {
//         int256 latitude;  // Scaled by a factor of 10^6 for precision
//         int256 longitude;
//     }

//     // Struct to store a message
//     struct Message {
//         string content;       // The message text
//         uint256 timestamp;    // Timestamp of the message
//         address sender;       // Address of the sender
//         Coordinate location;  // GPS coordinates of the sender's vehicle
//     }

//     // Array to store all messages
//     Message[] public messages;

//     // Event to emit when a new message is sent
//     event MessageSent(
//         string content,
//         uint256 timestamp,
//         address indexed sender,
//         int256 latitude,
//         int256 longitude
//     );

//     // Function to send a message with GPS coordinates
//     function sendMessage(
        
//         string memory _content,
//         int256 _latitude,
//         int256 _longitude
//     ) public {
//         require(bytes(_content).length > 0, "Message cannot be empty");

//         // Create a new message and add it to the array
//         Message memory newMessage = Message({
//             content: _content,
//             timestamp: block.timestamp, // Current block timestamp
//             sender: msg.sender,         // Address of the sender
//             location: Coordinate({
//                 latitude: _latitude,
//                 longitude: _longitude
//             })
//         });

//         messages.push(newMessage);

//         // Emit an event for the new message
//         emit MessageSent(_content, block.timestamp, msg.sender, _latitude, _longitude);
//     }

//     // Function to get all messages (returns an array of messages)
//     function getAllMessages() public view returns (Message[] memory) {
//         return messages;
//     }

//     // Function to get a specific message by index
//     function getMessage(uint256 index) public view returns (
//         string memory content,
//         uint256 timestamp,
//         address sender,
//         int256 latitude,
//         int256 longitude
//     ) {
//         require(index < messages.length, "Index out of bounds");
        
//         Message memory msgData = messages[index];
        
//         return (
//             msgData.content,
//             msgData.timestamp,
//             msgData.sender,
//             msgData.location.latitude,
//             msgData.location.longitude
//         );
//     }
// }

//SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract TrustContract {
    // Struct to store vehicle information
    struct Vehicle {
        uint256 trustValue; // Trust value of the vehicle (0-10)
        bool isRevoked;     // Security status (true if revoked)
    }

    // Mapping to store vehicles by their ID
    mapping(string => Vehicle) public vehicles;

    // Event to log trust value updates
    event TrustValueUpdated(string vehicleId, uint256 newTrustValue);

    // Set the initial trust value for a vehicle
    function setTrustValue(string memory vehicleId, uint256 trustValue) public {
        require(trustValue <= 10, "Trust value must be between 0 and 10");
        vehicles[vehicleId] = Vehicle({
            trustValue: trustValue,
            isRevoked: false
        });
    }

    // Update the trust value of a vehicle by an offset
    function updateTrustValue(string memory vehicleId, int256 offset) public {
        require(vehicles[vehicleId].trustValue != 0, "Vehicle does not exist");

        uint256 newTrustValue;
        if (offset > 0) {
            newTrustValue = vehicles[vehicleId].trustValue + uint256(offset);
        } else {
            newTrustValue = vehicles[vehicleId].trustValue - uint256(-offset);
        }

        // Ensure trust value stays within bounds (0-10)
        if (newTrustValue > 10) {
            newTrustValue = 10;
        } else if (newTrustValue < 0) {
            newTrustValue = 0;
        }

        vehicles[vehicleId].trustValue = newTrustValue;
        emit TrustValueUpdated(vehicleId, newTrustValue);
    }

    // Query the trust value of a vehicle
    function queryTrustValue(string memory vehicleId) public view returns (uint256) {
        require(vehicles[vehicleId].trustValue != 0, "Vehicle does not exist");
        return vehicles[vehicleId].trustValue;
    }

    // Classify a vehicle as high-priority, trusted, or untrusted
    function classifyVehicle(string memory vehicleId) public view returns (string memory) {
        require(vehicles[vehicleId].trustValue != 0, "Vehicle does not exist");

        if (vehicles[vehicleId].trustValue >= 8) {
            return "High-Priority";
        } else if (vehicles[vehicleId].trustValue >= 5) {
            return "Trusted";
        } else {
            return "Untrusted";
        }
    }

    // Revoke a vehicle (set security status to revoked)
    function revokeVehicle(string memory vehicleId) public {
        require(vehicles[vehicleId].trustValue != 0, "Vehicle does not exist");
        vehicles[vehicleId].isRevoked = true;
    }

    // Check if a vehicle is revoked
    function isRevoked(string memory vehicleId) public view returns (bool) {
        require(vehicles[vehicleId].trustValue != 0, "Vehicle does not exist");
        return vehicles[vehicleId].isRevoked;
    }
}
