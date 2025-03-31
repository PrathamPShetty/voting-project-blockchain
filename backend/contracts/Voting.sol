// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Voting {
    struct Batch {
        string name;
        string description;
        uint256 timestamp;
    }

    Batch[] public batches;

    event BatchCreated(string name, string description, uint256 timestamp);

    function createBatch(string memory _name, string memory _description) public {
        batches.push(Batch(_name, _description, block.timestamp));
        emit BatchCreated(_name, _description, block.timestamp);
    }

    function getAllBatches() public view returns (string[] memory, string[] memory, uint256[] memory) {
        uint256 length = batches.length;
        string[] memory names = new string[](length);
        string[] memory descriptions = new string[](length);
        uint256[] memory timestamps = new uint256[](length);

        for (uint256 i = 0; i < length; i++) {
            names[i] = batches[i].name;
            descriptions[i] = batches[i].description;
            timestamps[i] = batches[i].timestamp;
        }

        return (names, descriptions, timestamps);
    }

    function getBatchCount() public view returns (uint256) {
        return batches.length;
    }
}
