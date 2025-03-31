const { Web3 } = require('web3');
const web3 = new Web3(new Web3.providers.HttpProvider("http://127.0.0.1:7545"));
const votingABI = require("./artifacts/contracts/Voting.sol/Voting.json");
const contractAbi = votingABI.abi;
const contractAddress = '0x320c2901Bf606180565f1170bB5c3cAC22f1A7eE';
const contract = new web3.eth.Contract(contractAbi, contractAddress);

const account = '0x575AefFA41BDF98DC2f979186332fF96685fC12B'; // Replace with your Ganache account

// Function to create a batch
async function createBatch(name, description) {
    try {
        const tx = await contract.methods.createBatch(name, description).send({
            from: account,
            gas: 3000000
        });
        console.log("Transaction successful:", tx.transactionHash);
    } catch (error) {
        console.error("Error creating batch:", error.message);
    }
}

// Function to fetch all batches
async function getAllBatches() {
    try {
        let batchData = await contract.methods.getAllBatches().call();
        const names = batchData[0];
        const descriptions = batchData[1];
        const timestamps = batchData[2];

        const batches = names.map((name, index) => ({
            name,
            description: descriptions[index],
            timestamp: new Date(Number(timestamps[index]) * 1000).toLocaleString() // Convert BigInt
        }));

        console.log("Fetched Batches:", batches);
    } catch (error) {
        console.error('Error fetching batches:', error.message);
    }
}

// Function to get batch count
async function getBatchCount() {
    try {
        let count = await contract.methods.getBatchCount().call();
        console.log("Batch Count:", count.toString()); // Convert BigInt to string
    } catch (error) {
        console.error("Error fetching batch count:", error.message);
    }
}

// Example usage
(async () => {
    await createBatch("Test Batch", "This is a test batch");
    await getAllBatches();
    await getBatchCount();
})();
