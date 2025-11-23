// // import inquirer from "inquirer";
// // import fs from "fs-extra";
// // import path from "path";
// // import { execSync } from "child_process";
// // import yaml from "js-yaml";
// // import { ethers } from "ethers";

// // async function main() {
// //   console.log("Welcome to the Solidity Contract Deployer!");

// //   // Step 1: Ask for wallet access
// //   const { walletAccess, privateKey } = await inquirer.prompt([
// //     {
// //       type: "list",
// //       name: "walletAccess",
// //       message: "Choose wallet access:",
// //       choices: ["Raw HEX private key"],
// //     },
// //     {
// //       type: "password",
// //       name: "privateKey",
// //       message: "Enter raw HEX private key:",
// //       mask: '*', // Mask input with asterisks
// //     },
// //   ]);

// //   // Step 2: Initialize wallet and provider
// //   let wallet;
// //   try {
// //     wallet = new ethers.Wallet(privateKey);
// //   } catch (error) {
// //     console.error("Invalid private key!");
// //     process.exit(1);
// //   }
// //   const provider = ethers.getDefaultProvider("https://rpc-testnet.qanplatform.com"); // Adjust provider URL as needed
// //   wallet = wallet.connect(provider);

// //   const balance = await wallet.getBalance();
// //   console.log(`Wallet address: ${wallet.address}`);
// //   console.log(`Avail. balance: ${ethers.utils.formatEther(balance)} ETH`);

// //   // Step 3: Main menu
// //   const { action } = await inquirer.prompt([
// //     {
// //       type: "list",
// //       name: "action",
// //       message: "What would you like to do?",
// //       choices: ["Deploy contract", "Interact with contract"],
// //     },
// //   ]);

// //   if (action === "Deploy contract") {
// //     await deployContract(wallet);
// //   } else {
// //     console.log("Interaction feature not implemented yet!");
// //   }
// // }

// // async function deployContract(wallet) {
// //   console.log("Compiling contracts...");

// //   // Step 4: Compile Solidity files in the contracts directory
// //   const contractsPath = path.join("/contracts");
// //   const contractFiles = fs
// //     .readdirSync(contractsPath)
// //     .filter((file) => file.endsWith(".sol"));

// //   if (contractFiles.length === 0) {
// //     console.error("No Solidity files found!");
// //     return;
// //   }

// //   const compiledContracts = compileContracts(contractsPath, contractFiles);

// //   // Step 5: Prompt user to select a contract
// //   const { contractName } = await inquirer.prompt([
// //     {
// //       type: "list",
// //       name: "contractName",
// //       message: "Choose contract to deploy:",
// //       choices: Object.keys(compiledContracts),
// //     },
// //   ]);

// //   const contractData = compiledContracts[contractName];

// //   // Step 6: Ask for constructor parameters
// //   const constructorArgs = [];
// //   for (const input of contractData.abi.find(
// //     (item) => item.type === "constructor"
// //   )?.inputs || []) {
// //     const { value } = await inquirer.prompt([
// //       {
// //         type: "input",
// //         name: "value",
// //         message: `Constructor value ${input.name} (${input.type}):`,
// //       },
// //     ]);
// //     constructorArgs.push(value);
// //   }

// //   // Step 7: Deploy the contract
// //   console.log("Deploying contract...");
// //   const factory = new ethers.ContractFactory(
// //     contractData.abi,
// //     contractData.bytecode,
// //     wallet
// //   );

// //   try {
// //     const contract = await factory.deploy(...constructorArgs, {
// //       gasLimit: 8000000, // Set a manual gas limit
// //     });
// //     await contract.deployed();

// //     console.log(`Contract deployed at address: ${contract.address}`);

// //     // Step 8: Save the deployed contract address
// //     saveAddressToAddressBook(contractName, contract.address);

// //     // Step 9: Start interaction menu
// //     await interactWithContract(contract, contractData.abi, wallet);
// //   } catch (error) {
// //     console.error(`Failed to deploy contract: ${error.message}`);
// //   }
// // }

// // async function interactWithContract(contract, abi, wallet) {
// //   console.log(`You are now interacting with the contract at ${contract.address}`);

// //   while (true) {
// //     const { action } = await inquirer.prompt([
// //       {
// //         type: "list",
// //         name: "action",
// //         message: "Choose an action:",
// //         choices: [

// //           "Call a function",
// //           "Send a transaction",
// //           "Exit interaction menu",
// //         ],
// //       },
// //     ]);

// //     if (action === "Exit interaction menu") {
// //       console.log("Exiting interaction menu...");
// //       break;
// //     }

// //     const functions = abi.filter(
// //       (item) => item.type === "function" && (action === "Call a function" ? item.stateMutability === "view" || item.stateMutability === "pure" : item.stateMutability === "nonpayable" || item.stateMutability === "payable")
// //     );

// //     const { functionName } = await inquirer.prompt([
// //       {
// //         type: "list",
// //         name: "functionName",
// //         message: "Choose a function to interact with:",
// //         choices: functions.map((func) => func.name),
// //       },
// //     ]);

// //     const selectedFunction = functions.find((func) => func.name === functionName);

// //     const args = [];
// //     for (const input of selectedFunction.inputs) {
// //       const { value } = await inquirer.prompt([
// //         {
// //           type: "input",
// //           name: "value",
// //           message: `Enter value for ${input.name} (${input.type}):`,
// //         },
// //       ]);
// //       args.push(value);
// //     }

// //     try {
// //       if (action === "Call a function") {
// //         // Read-only function call
// //         const result = await contract[functionName](...args);
// //         console.log(`Result: ${result}`);
// //       } else if (action === "Send a transaction") {
// //         // Send a transaction
// //         const tx = await contract[functionName](...args);
// //         await tx.wait();
// //         console.log(`Transaction successful! TX Hash: ${tx.hash}`);
// //       }
// //     } catch (error) {
// //       console.error(`Failed to interact with contract: ${error.message}`);
// //     }
// //   }
// // }




// // function compileContracts(contractsPath, contractFiles) {
// //   const compiledContracts = {};

// //   for (const file of contractFiles) {
// //     const filePath = path.join(contractsPath, file);
// //     console.log(`Compiling ${file}...`);

// //     try {
// //       // Run the solc command and capture output
// //       //const command = `solc --combined-json abi,bin ${filePath}`;
// //       const command = `solc --optimize --evm-version paris --combined-json abi,bin ${filePath}`;

// //       const output = execSync(command, { encoding: "utf8" });

// //       // Parse the JSON output from solc
// //       const jsonOutput = JSON.parse(output);

// //       // Debugging output: Inspect the parsed `contracts` field
// //       //console.log(`Parsed contracts for ${file}:\n${JSON.stringify(jsonOutput.contracts, null, 2)}`);

// //       // Ensure `contracts` field exists
// //       if (!jsonOutput.contracts) {
// //         throw new Error(`Unexpected solc output: 'contracts' field is missing.`);
// //       }

// //       // Process each contract in the JSON output
// //       for (const [key, value] of Object.entries(jsonOutput.contracts)) {
// //         const contractName = key.split(":")[1]; // Extract the contract name
// //         compiledContracts[contractName] = {
// //           abi: value.abi, // Use the ABI directly without JSON.parse
// //           bytecode: `0x${value.bin}`, // Add the 0x prefix to the bytecode
// //         };
// //       }
// //     } catch (error) {
// //       // Log errors for debugging
// //       console.error(`Failed to compile ${file}: ${error.message}`);
// //       if (error.stdout) {
// //         console.error(`solc stdout: ${error.stdout}`);
// //       }
// //       if (error.stderr) {
// //         console.error(`solc stderr: ${error.stderr}`);
// //       }
// //     }
// //   }

// //   // Ensure at least one contract was compiled
// //   if (Object.keys(compiledContracts).length === 0) {
// //     throw new Error("No contracts were compiled. Please check your Solidity files.");
// //   }

// //   return compiledContracts;
// // }




// // function saveAddressToAddressBook(contractName, contractAddress) {
// //   const addressBookPath = path.join("/contracts", "address-book.yml");
// //   let addressBook = {};

// //   // Load existing address book if it exists
// //   if (fs.existsSync(addressBookPath)) {
// //     addressBook = yaml.load(fs.readFileSync(addressBookPath, "utf8"));
// //   }

// //   // Add the new address
// //   addressBook[contractName] = contractAddress;

// //   // Save updated address book
// //   fs.writeFileSync(addressBookPath, yaml.dump(addressBook));
// //   console.log(`Saved ${contractName} address to address-book.yml`);
// // }

// // // Run the application
// // main().catch((error) => {
// //   console.error(error);
// //   process.exit(1);
// // });

// import inquirer from "inquirer";
// import fs from "fs-extra";
// import path from "path";
// import { ethers } from "ethers";

// // ABI for the VehicleMessaging contract
// const contractABI = [
//     {
//       "inputs": [
//         {
//           "internalType": "string",
//           "name": "vehicleId",
//           "type": "string"
//         }
//       ],
//       "name": "revokeVehicle",
//       "outputs": [],
//       "stateMutability": "nonpayable",
//       "type": "function"
//     },
//     {
//       "inputs": [
//         {
//           "internalType": "string",
//           "name": "vehicleId",
//           "type": "string"
//         },
//         {
//           "internalType": "uint256",
//           "name": "trustValue",
//           "type": "uint256"
//         }
//       ],
//       "name": "setTrustValue",
//       "outputs": [],
//       "stateMutability": "nonpayable",
//       "type": "function"
//     },
//     {
//       "anonymous": false,
//       "inputs": [
//         {
//           "indexed": false,
//           "internalType": "string",
//           "name": "vehicleId",
//           "type": "string"
//         },
//         {
//           "indexed": false,
//           "internalType": "uint256",
//           "name": "newTrustValue",
//           "type": "uint256"
//         }
//       ],
//       "name": "TrustValueUpdated",
//       "type": "event"
//     },
//     {
//       "inputs": [
//         {
//           "internalType": "string",
//           "name": "vehicleId",
//           "type": "string"
//         },
//         {
//           "internalType": "int256",
//           "name": "offset",
//           "type": "int256"
//         }
//       ],
//       "name": "updateTrustValue",
//       "outputs": [],
//       "stateMutability": "nonpayable",
//       "type": "function"
//     },
//     {
//       "inputs": [
//         {
//           "internalType": "string",
//           "name": "vehicleId",
//           "type": "string"
//         }
//       ],
//       "name": "classifyVehicle",
//       "outputs": [
//         {
//           "internalType": "string",
//           "name": "",
//           "type": "string"
//         }
//       ],
//       "stateMutability": "view",
//       "type": "function"
//     },
//     {
//       "inputs": [
//         {
//           "internalType": "string",
//           "name": "vehicleId",
//           "type": "string"
//         }
//       ],
//       "name": "isRevoked",
//       "outputs": [
//         {
//           "internalType": "bool",
//           "name": "",
//           "type": "bool"
//         }
//       ],
//       "stateMutability": "view",
//       "type": "function"
//     },
//     {
//       "inputs": [
//         {
//           "internalType": "string",
//           "name": "vehicleId",
//           "type": "string"
//         }
//       ],
//       "name": "queryTrustValue",
//       "outputs": [
//         {
//           "internalType": "uint256",
//           "name": "",
//           "type": "uint256"
//         }
//       ],
//       "stateMutability": "view",
//       "type": "function"
//     },
//     {
//       "inputs": [
//         {
//           "internalType": "string",
//           "name": "",
//           "type": "string"
//         }
//       ],
//       "name": "vehicles",
//       "outputs": [
//         {
//           "internalType": "uint256",
//           "name": "trustValue",
//           "type": "uint256"
//         },
//         {
//           "internalType": "bool",
//           "name": "isRevoked",
//           "type": "bool"
//         }
//       ],
//       "stateMutability": "view",
//       "type": "function"
//     }
// ];

// async function main() {
//   console.log("🚗 Welcome to the Vehicle Messaging CLI!");

//   // Step 1: Ask for wallet access and network
//   const { network, walletAccess, privateKey } = await inquirer.prompt([
//     {
//       type: "list",
//       name: "network",
//       message: "Choose network:",
//       choices: ["QAN Testnet"], //QAN Mainnet
//     },
//     {
//       type: "list",
//       name: "walletAccess",
//       message: "Choose wallet access:",
//       choices: ["Raw HEX private key"],
//     },
//     {
//       type: "password",
//       name: "privateKey",
//       message: "Enter raw HEX private key:",
//       mask: '*', // Mask input with asterisks
//     },
//   ]);

//   // Step 2: Initialize wallet and provider
//   let wallet;
//   try {
//     wallet = new ethers.Wallet(privateKey);
//   } catch (error) {
//     console.error("Invalid private key!");
//     process.exit(1);
//   }
  
//   // Set provider based on selected network
//   const providerUrl = "https://rpc-testnet.qanplatform.com";
    
  
//   const provider = new ethers.providers.JsonRpcProvider(providerUrl);
//   wallet = wallet.connect(provider);

//   const balance = await wallet.getBalance();
//   console.log(`Wallet address: ${wallet.address}`);
//   console.log(`Available balance: ${ethers.utils.formatEther(balance)} QAN`);

//   // Step 3: Ask for contract address or deploy new contract
//   const { contractChoice } = await inquirer.prompt([
//     {
//       type: "list",
//       name: "contractChoice",
//       message: "What would you like to do?",
//       choices: ["Interact with existing contract", "Deploy new VehicleMessaging contract"],
//     },
//   ]);

//   let contractAddress;
//   let contract;

//   if (contractChoice === "Deploy new VehicleMessaging contract") {
//     contract = await deployVehicleMessagingContract(wallet);
//     contractAddress = contract.address;
//   } else {
//     const answer = await inquirer.prompt([
//       {
//         type: "input",
//         name: "contractAddress",
//         message: "Enter the VehicleMessaging contract address:",
//         validate: (input) => ethers.
//         dress(input) ? true : "Please enter a valid contract address",
//       },
//     ]);
//     contractAddress = answer.contractAddress;
//     contract = new ethers.Contract(contractAddress, contractABI, wallet);
//   }

//   console.log(`Connected to VehicleMessaging contract at ${contractAddress}`);

//   // Step 4: Main interaction loop
//   await interactWithContract(contract, wallet);
// }

// async function deployVehicleMessagingContract(wallet) {
//   console.log("Deploying new VehicleMessaging contract...");
  
//   // Create contract factory
//   const factory = new ethers.ContractFactory(
//     contractABI,
//     "", 
//     wallet
//   );

//   try {
//     const contract = await factory.deploy({
//       gasLimit: 5000000,
//     });
    
//     console.log("Deploying contract, please wait...");
//     await contract.deployed();
    
//     console.log(`✅ Contract deployed successfully at address: ${contract.address}`);
    
//     // Save the contract address to a local file
//     saveContractAddress(contract.address);
    
//     return contract;
//   } catch (error) {
//     console.error(`Failed to deploy contract: ${error.message}`);
//     process.exit(1);
//   }
// }

// async function interactWithContract(contract, wallet) {
//   while (true) {
//     const { action } = await inquirer.prompt([
//       {
//         type: "list",
//         name: "action",
//         message: "Choose an action:",
//         choices: [
//           "📨 Set trust Value",
//           "📋 Update trust Value",
//           "🔍 Query trust value",
//           "📊 Classify trust value",
//           "📊 Revoke vehicle",
//           "❌ Exit"
//         ],
//       },
//     ]);

//     if (action === "❌ Exit") {
//       console.log("Goodbye! Thanks for using Vehicle Messaging CLI.");
//       process.exit(0);
//     }

//     try {
//       if (action === "📨 Set trust Value") {
//         await setTrustValue(contract);
//       } else if (action === "📋 Update trust Value") {
//         await updateTrustValue(contract);
//       } else if (action === "🔍 Query trust value") {
//         await queryTrustValue(contract);
//       } else if (action === "📊 Classify trust value") {
//         await classifyVehicle(contract);
//       } else if (action === "📊 Revoke vehicle") {
//         await revokeVehicle(contract);
//       }
//     } catch (error) {
//       console.error(`Error: ${error.message}`);
//     }
//   }
// }

// async function setTrustValue(vehicleId, trustValue) {
//   const tx = await contract.setTrustValue(vehicleId, trustValue);
//   await tx.wait();
//   console.log(`Set trust value for vehicle ${vehicleId} to ${trustValue}`);
// }

// async function updateTrustValue(vehicleId, offset) {
//   const tx = await contract.updateTrustValue(vehicleId, offset);
//   await tx.wait();
//   console.log(`Updated trust value for vehicle ${vehicleId} by ${offset}`);
// }

// async function queryTrustValue(vehicleId) {
//   const trustValue = await contract.queryTrustValue(vehicleId);
//   console.log(`Trust value for vehicle ${vehicleId}: ${trustValue}`);
//   return trustValue;
// }

// async function classifyVehicle(vehicleId) {
//   const classification = await contract.classifyVehicle(vehicleId);
//   console.log(`Vehicle ${vehicleId} is classified as: ${classification}`);
//   return classification;
// }

// async function revokeVehicle(vehicleId) {
//   const tx = await contract.revokeVehicle(vehicleId);
//   await tx.wait();
//   console.log(`Revoked vehicle ${vehicleId}`);
// }

// async function isRevoked(vehicleId) {
//   const revokedStatus = await contract.isRevoked(vehicleId);
//   console.log(`Vehicle ${vehicleId} is revoked: ${revokedStatus}`);
//   return revokedStatus;
// }

// // async function sendMessage(contract) {
// //   const { content, latitude, longitude } = await inquirer.prompt([
// //     {
// //       type: "input",
// //       name: "content",
// //       message: "Enter your message:",
// //       validate: (input) => input.trim() !== "" ? true : "Message cannot be empty",
// //     },
// //     {
// //       type: "input",
// //       name: "latitude",
// //       message: "Enter latitude (scaled by 10^6, e.g. 37.7749° = 37774900):",
// //       default: "37774900",
// //       validate: (input) => !isNaN(input) ? true : "Please enter a valid number",
// //     },
// //     {
// //       type: "input",
// //       name: "longitude",
// //       message: "Enter longitude (scaled by 10^6, e.g. -122.4194° = -122419400):",
// //       default: "-122419400",
// //       validate: (input) => !isNaN(input) ? true : "Please enter a valid number",
// //     },
// //   ]);

// //   console.log("Sending message, please wait...");
  
// //   try {
// //     const tx = await contract.sendMessage(
// //       content,
// //       latitude,
// //       longitude,
// //       {
// //         gasLimit: 500000 // Set appropriate gas limit
// //       }
// //     );
    
// //     console.log(`Transaction hash: ${tx.hash}`);
// //     console.log("Waiting for transaction confirmation...");
    
// //     await tx.wait();
// //     console.log("✅ Message sent successfully!");
// //   } catch (error) {
// //     console.error(`Failed to send message: ${error.message}`);
// //   }
// // }

// // async function viewAllMessages(contract) {
// //   console.log("Fetching all messages...");
  
// //   try {
// //     const messages = await contract.getAllMessages();
    
// //     if (messages.length === 0) {
// //       console.log("No messages found.");
// //       return;
// //     }
    
// //     console.log(`\n📨 Found ${messages.length} messages:`);
    
// //     messages.forEach((msg, index) => {
// //       const date = new Date(msg.timestamp * 1000);
      
// //       // Format coordinates from scaled integer to decimal degrees
// //       const lat = (msg.location.latitude / 1000000).toFixed(6);
// //       const lng = (msg.location.longitude / 1000000).toFixed(6);
      
// //       console.log(`\n📝 Message #${index}:`);
// //       console.log(`Content: ${msg.content}`);
// //       console.log(`Time: ${date.toLocaleString()}`);
// //       console.log(`Sender: ${msg.sender}`);
// //       console.log(`Location: ${lat}°, ${lng}°`);
// //       console.log("----------------------------------------");
// //     });
// //   } catch (error) {
// //     console.error(`Failed to fetch messages: ${error.message}`);
// //   }
// // }

// // async function viewSpecificMessage(contract) {
// //   const { index } = await inquirer.prompt([
// //     {
// //       type: "input",
// //       name: "index",
// //       message: "Enter message index to view:",
// //       validate: (input) => !isNaN(input) ? true : "Please enter a valid number",
// //     },
// //   ]);
  
// //   try {
// //     const [content, timestamp, sender, latitude, longitude] = await contract.getMessage(index);
    
// //     const date = new Date(timestamp * 1000);
    
// //     // Format coordinates from scaled integer to decimal degrees
// //     const lat = (latitude / 1000000).toFixed(6);
// //     const lng = (longitude / 1000000).toFixed(6);
    
// //     console.log(`\n📝 Message #${index}:`);
// //     console.log(`Content: ${content}`);
// //     console.log(`Time: ${date.toLocaleString()}`);
// //     console.log(`Sender: ${sender}`);
// //     console.log(`Location: ${lat}°, ${lng}°`);
// //   } catch (error) {
// //     if (error.message.includes("Index out of bounds")) {
// //       console.error("Error: Message index does not exist.");
// //     } else {
// //       console.error(`Failed to fetch message: ${error.message}`);
// //     }
// //   }
// // }

// // async function listenForMessages(contract) {
// //   console.log("📡 Listening for new messages... (Press Ctrl+C to stop)");
  
// //   contract.on("MessageSent", (content, timestamp, sender, latitude, longitude) => {
// //     const date = new Date(timestamp * 1000);
    
// //     // Format coordinates from scaled integer to decimal degrees
// //     const lat = (latitude / 1000000).toFixed(6);
// //     const lng = (longitude / 1000000).toFixed(6);
    
// //     console.log("\n📥 New message received!");
// //     console.log(`Content: ${content}`);
// //     console.log(`Time: ${date.toLocaleString()}`);
// //     console.log(`Sender: ${sender}`);
// //     console.log(`Location: ${lat}°, ${lng}°`);
// //     console.log("----------------------------------------");
// //   });
  
// //   // Keep the process running to listen for events
// //   await new Promise(() => {}); // This promise never resolves
// // }

// function saveContractAddress(address) {
//   const filePath = path.join(process.cwd(), "vehicle-messaging-address.txt");
  
//   fs.writeFileSync(filePath, address);
//   console.log(`Contract address saved to ${filePath}`);
// }

// // Run the application
// main().catch((error) => {
//   console.error(error);
//   process.exit(1);
// });


import inquirer from "inquirer";
import fs from "fs-extra";
import path from "path";
import { execSync } from "child_process";
import yaml from "js-yaml";
import { ethers } from "ethers";

async function main() {
  console.log("Welcome to the Solidity Contract Deployer!");

  // Step 1: Ask for wallet access
  const { walletAccess, privateKey } = await inquirer.prompt([
    {
      type: "list",
      name: "walletAccess",
      message: "Choose wallet access:",
      choices: ["Raw HEX private key"],
    },
    {
      type: "password",
      name: "privateKey",
      message: "Enter raw HEX private key:",
      mask: '*', // Mask input with asterisks
    },
  ]);

  // Step 2: Initialize wallet and provider
  let wallet;
  try {
    wallet = new ethers.Wallet(privateKey);
  } catch (error) {
    console.error("Invalid private key!");
    process.exit(1);
  }
  const provider = ethers.getDefaultProvider("https://rpc-testnet-dev.qanplatform.com"); // Adjust provider URL as needed
  wallet = wallet.connect(provider);

  const balance = await wallet.getBalance();
  console.log(`Wallet address: ${wallet.address}`);
  console.log(`Avail. balance: ${ethers.utils.formatEther(balance)} ETH`);

  // Step 3: Main menu
  const { action } = await inquirer.prompt([
    {
      type: "list",
      name: "action",
      message: "What would you like to do?",
      choices: ["Deploy contract", "Interact with contract"],
    },
  ]);

  if (action === "Deploy contract") {
    await deployContract(wallet);
  } else {
    await interactWithDeployedContract(wallet);
  }
}

async function deployContract(wallet) {
  console.log("Compiling contracts...");

  // Step 4: Compile Solidity files in the contracts directory
  const contractsPath = path.join("/contracts");
  const contractFiles = fs
    .readdirSync(contractsPath)
    .filter((file) => file.endsWith(".sol"));

  if (contractFiles.length === 0) {
    console.error("No Solidity files found!");
    return;
  }

  const compiledContracts = compileContracts(contractsPath, contractFiles);

  // Step 5: Prompt user to select a contract
  const { contractName } = await inquirer.prompt([
    {
      type: "list",
      name: "contractName",
      message: "Choose contract to deploy:",
      choices: Object.keys(compiledContracts),
    },
  ]);

  const contractData = compiledContracts[contractName];

  // Step 6: Ask for constructor parameters
  const constructorArgs = [];
  for (const input of contractData.abi.find(
    (item) => item.type === "constructor"
  )?.inputs || []) {
    const { value } = await inquirer.prompt([
      {
        type: "input",
        name: "value",
        message: `Constructor value ${input.name} (${input.type}):`,
      },
    ]);
    constructorArgs.push(value);
  }

  // Step 7: Deploy the contract
  console.log("Deploying contract...");
  const factory = new ethers.ContractFactory(
    contractData.abi,
    contractData.bytecode,
    wallet
  );

  try {
    const contract = await factory.deploy(...constructorArgs, {
      gasLimit: 8000000, // Set a manual gas limit
    });
    await contract.deployed();

    console.log(`Contract deployed at address: ${contract.address}`);

    // Step 8: Save the deployed contract address
    saveAddressToAddressBook(contractName, contract.address);

    // Step 9: Start interaction menu
    await interactWithContract(contract, contractData.abi, wallet);
  } catch (error) {
    console.error(`Failed to deploy contract: ${error.message}`);
  }
}

async function interactWithDeployedContract(wallet) {
  const addressBookPath = path.join("/contracts", "address-book.yml");
  if (!fs.existsSync(addressBookPath)) {
    console.error("No deployed contracts found. Please deploy a contract first.");
    return;
  }

  const addressBook = yaml.load(fs.readFileSync(addressBookPath, "utf8"));
  const { contractName } = await inquirer.prompt([
    {
      type: "list",
      name: "contractName",
      message: "Choose a deployed contract to interact with:",
      choices: Object.keys(addressBook),
    },
  ]);

  const contractAddress = addressBook[contractName];
  const contractABI = getContractABI(contractName); // Implement this function to load ABI

  const contract = new ethers.Contract(contractAddress, contractABI, wallet);
  await interactWithContract(contract, contractABI, wallet);
}

async function interactWithContract(contract, abi, wallet) {
  console.log(`You are now interacting with the contract at ${contract.address}`);

  while (true) {
    const { action } = await inquirer.prompt([
      {
        type: "list",
        name: "action",
        message: "Choose an action:",
        choices: [
          "Set trust value",
          "Update trust value",
          "Query trust value",
          "Classify vehicle",
          "Revoke vehicle",
          "Check if vehicle is revoked",
          "Exit interaction menu",
        ],
      },
    ]);

    if (action === "Exit interaction menu") {
      console.log("Exiting interaction menu...");
      break;
    }

    let result;
    switch (action) {
      case "Set trust value":
        const { vehicleId, trustValue } = await inquirer.prompt([
          {
            type: "input",
            name: "vehicleId",
            message: "Enter vehicle ID:",
          },
          {
            type: "input",
            name: "trustValue",
            message: "Enter trust value (0-10):",
          },
        ]);
        result = await contract.setTrustValue(vehicleId, trustValue);
        await result.wait();
        console.log(`Set trust value for vehicle ${vehicleId} to ${trustValue}`);
        break;

      case "Update trust value":
        const { vehicleId: updateVehicleId, offset } = await inquirer.prompt([
          {
            type: "input",
            name: "vehicleId",
            message: "Enter vehicle ID:",
          },
          {
            type: "input",
            name: "offset",
            message: "Enter offset (e.g., +1 or -1):",
          },
        ]);
        result = await contract.updateTrustValue(updateVehicleId, offset);
        await result.wait();
        console.log(`Updated trust value for vehicle ${updateVehicleId} by ${offset}`);
        break;

      case "Query trust value":
        const { vehicleId: queryVehicleId } = await inquirer.prompt([
          {
            type: "input",
            name: "vehicleId",
            message: "Enter vehicle ID:",
          },
        ]);
        trustValue = await contract.queryTrustValue(queryVehicleId);
        console.log(`Trust value for vehicle ${queryVehicleId}: ${trustValue}`);
        break;

      case "Classify vehicle":
        const { vehicleId: classifyVehicleId } = await inquirer.prompt([
          {
            type: "input",
            name: "vehicleId",
            message: "Enter vehicle ID:",
          },
        ]);
        const classification = await contract.classifyVehicle(classifyVehicleId);
        console.log(`Vehicle ${classifyVehicleId} is classified as: ${classification}`);
        break;

      case "Revoke vehicle":
        const { vehicleId: revokeVehicleId } = await inquirer.prompt([
          {
            type: "input",
            name: "vehicleId",
            message: "Enter vehicle ID:",
          },
        ]);
        result = await contract.revokeVehicle(revokeVehicleId);
        await result.wait();
        console.log(`Revoked vehicle ${revokeVehicleId}`);
        break;

      case "Check if vehicle is revoked":
        const { vehicleId: isRevokedVehicleId } = await inquirer.prompt([
          {
            type: "input",
            name: "vehicleId",
            message: "Enter vehicle ID:",
          },
        ]);
        const isRevoked = await contract.isRevoked(isRevokedVehicleId);
        console.log(`Vehicle ${isRevokedVehicleId} is revoked: ${isRevoked}`);
        break;

      default:
        console.log("Invalid action!");
        break;
    }
  }
}

function compileContracts(contractsPath, contractFiles) {
  const compiledContracts = {};

  for (const file of contractFiles) {
    const filePath = path.join(contractsPath, file);
    console.log(`Compiling ${file}...`);

    try {
      const command = `solc --optimize --evm-version paris --combined-json abi,bin ${filePath}`;
      const output = execSync(command, { encoding: "utf8" });
      const jsonOutput = JSON.parse(output);

      if (!jsonOutput.contracts) {
        throw new Error(`Unexpected solc output: 'contracts' field is missing.`);
      }

      for (const [key, value] of Object.entries(jsonOutput.contracts)) {
        const contractName = key.split(":")[1];
        compiledContracts[contractName] = {
          abi: value.abi,
          bytecode: `0x${value.bin}`,
        };
      }
    } catch (error) {
      console.error(`Failed to compile ${file}: ${error.message}`);
      if (error.stdout) {
        console.error(`solc stdout: ${error.stdout}`);
      }
      if (error.stderr) {
        console.error(`solc stderr: ${error.stderr}`);
      }
    }
  }

  if (Object.keys(compiledContracts).length === 0) {
    throw new Error("No contracts were compiled. Please check your Solidity files.");
  }

  return compiledContracts;
}

function saveAddressToAddressBook(contractName, contractAddress) {
  const addressBookPath = path.join("/contracts", "address-book.yml");
  let addressBook = {};

  if (fs.existsSync(addressBookPath)) {
    addressBook = yaml.load(fs.readFileSync(addressBookPath, "utf8"));
  }

  addressBook[contractName] = contractAddress;
  fs.writeFileSync(addressBookPath, yaml.dump(addressBook));
  console.log(`Saved ${contractName} address to address-book.yml`);
}

function getContractABI(contractName) {
  // Implement this function to load the ABI for the selected contract
  // Example: Load from a JSON file or hardcode the ABI
  const abiPath = path.join("/contracts", `${contractName}.json`);
  if (fs.existsSync(abiPath)) {
    return JSON.parse(fs.readFileSync(abiPath, "utf8")).abi;
  } else {
    throw new Error(`ABI for contract ${contractName} not found!`);
  }
}

// Run the application
main().catch((error) => {
  console.error(error);
  process.exit(1);
});
