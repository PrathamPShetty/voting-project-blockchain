require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config(); // Load environment variables from .env file

module.exports = {
  solidity: "0.8.28",
  networks: {
    ganache: {
      url: "http://127.0.0.1:7545", // Ganache RPC URL
      accounts: ["0x93ace4f4f045672ad4bafdc15707f0465c4bc3964588c50379fe0ec22d0e17c7"], // Private key from .env
    },
   
  },
};
