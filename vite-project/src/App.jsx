// // import { useState, useEffect } from 'react'
// // import abi from './contracts/contractsJson.json'
// // import './App.css'
// // import {ethers} from 'ethers'
// // import getAllMessage from './components/getAllMessage'
// // import sendMessage from './components/sendMessage'

// // function App() {
// //   const [state,setState]=useState({
// //     provider:null,
// //     signer:null,
// //     contract:null
// //   })
// //   const [account,setAccount]=useState('Not connected');
// //   useEffect(()=>{
// //     const template=async()=>{
// //       const contractAddres="0x3948881852103F8DF69f4Ffbf74686826dB76fAd";
// //       const contractABI=abi.abi;
// //       //Metamask part
// //       //1. In order do transactions on goerli testnet
// //       //2. Metmask consists of infura api which actually help in connectig to the blockhain
// //       try{

// //         const {ethereum}=window;
// //         const account = await ethereum.request({
// //           method:"eth_requestAccounts"
// //         })
 
// //         window.ethereum.on("accountsChanged",()=>{
// //          window.location.reload()
// //         })
// //         setAccount(account);
// //         const provider = new ethers.providers.Web3Provider(ethereum);//read the Blockchain
// //         const signer =  provider.getSigner(); //write the blockchain
        
// //         const contract = new ethers.Contract(
// //           contractAddres,
// //           contractABI,
// //           signer
// //         )
// //         console.log(contract)
// //       setState({provider,signer,contract});
       
// //       }catch(error){
// //         console.log(error)
// //       }
// //     }
// //     template();
// //   },[])
// //   return (
// //     <>
// //       {/* <div >
// //     <img src={chai} className="img-fluid" alt=".." width="100%" />
// //     <p style={{ marginTop: "10px", marginLeft: "5px" }}>
// //       <small>Connected Account - {account}</small>
// //     </p> */}
   
// //       <sendMessage></sendMessage>
// //       <getAllMessage></getAllMessage>
   
// //   {/* </div> */}
// //     </>
// //   )
// // }

// // export default App

// // App.js
// import React, { useState, useEffect } from 'react';
// import { ethers } from 'ethers';
// import './App.css';

// // ABI for the VehicleMessaging contract (same as in your CLI code)
// const contractABI = [
//   {
//     "inputs": [
//       {
//         "internalType": "string",
//         "name": "_content",
//         "type": "string"
//       },
//       {
//         "internalType": "int256",
//         "name": "_latitude",
//         "type": "int256"
//       },
//       {
//         "internalType": "int256",
//         "name": "_longitude",
//         "type": "int256"
//       }
//     ],
//     "name": "sendMessage",
//     "outputs": [],
//     "stateMutability": "nonpayable",
//     "type": "function"
//   },
//   {
//     "inputs": [],
//     "name": "getAllMessages",
//     "outputs": [
//       {
//         "components": [
//           {
//             "internalType": "string",
//             "name": "content",
//             "type": "string"
//           },
//           {
//             "internalType": "uint256",
//             "name": "timestamp",
//             "type": "uint256"
//           },
//           {
//             "internalType": "address",
//             "name": "sender",
//             "type": "address"
//           },
//           {
//             "components": [
//               {
//                 "internalType": "int256",
//                 "name": "latitude",
//                 "type": "int256"
//               },
//               {
//                 "internalType": "int256",
//                 "name": "longitude",
//                 "type": "int256"
//               }
//             ],
//             "internalType": "struct VehicleMessaging.Coordinate",
//             "name": "location",
//             "type": "tuple"
//           }
//         ],
//         "internalType": "struct VehicleMessaging.Message[]",
//         "name": "",
//         "type": "tuple[]"
//       }
//     ],
//     "stateMutability": "view",
//     "type": "function"
//   },
//   {
//     "inputs": [
//       {
//         "internalType": "uint256",
//         "name": "index",
//         "type": "uint256"
//       }
//     ],
//     "name": "getMessage",
//     "outputs": [
//       {
//         "internalType": "string",
//         "name": "content",
//         "type": "string"
//       },
//       {
//         "internalType": "uint256",
//         "name": "timestamp",
//         "type": "uint256"
//       },
//       {
//         "internalType": "address",
//         "name": "sender",
//         "type": "address"
//       },
//       {
//         "internalType": "int256",
//         "name": "latitude",
//         "type": "int256"
//       },
//       {
//         "internalType": "int256",
//         "name": "longitude",
//         "type": "int256"
//       }
//     ],
//     "stateMutability": "view",
//     "type": "function"
//   },
//   {
//     "anonymous": false,
//     "inputs": [
//       {
//         "indexed": false,
//         "internalType": "string",
//         "name": "content",
//         "type": "string"
//       },
//       {
//         "indexed": false,
//         "internalType": "uint256",
//         "name": "timestamp",
//         "type": "uint256"
//       },
//       {
//         "indexed": true,
//         "internalType": "address",
//         "name": "sender",
//         "type": "address"
//       },
//       {
//         "indexed": false,
//         "internalType": "int256",
//         "name": "latitude",
//         "type": "int256"
//       },
//       {
//         "indexed": false,
//         "internalType": "int256",
//         "name": "longitude",
//         "type": "int256"
//       }
//     ],
//     "name": "MessageSent",
//     "type": "event"
//   }
// ];

// function App() {
//   // State variables
//   const [provider, setProvider] = useState(null);
//   const [signer, setSigner] = useState(null);
//   const [contract, setContract] = useState(null);
//   const [account, setAccount] = useState('');
//   const [network, setNetwork] = useState('');
//   const [balance, setBalance] = useState('');
//   const [isConnected, setIsConnected] = useState(false);
//   const [contractAddress, setContractAddress] = useState('');
//   const [isContractConnected, setIsContractConnected] = useState(false);
//   const [messages, setMessages] = useState([]);
//   const [specificMessage, setSpecificMessage] = useState(null);
//   const [messageIndex, setMessageIndex] = useState('');
//   const [newMessage, setNewMessage] = useState('');
//   const [latitude, setLatitude] = useState('37774900');
//   const [longitude, setLongitude] = useState('-122419400');
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [tab, setTab] = useState('send');
//   const [newMessages, setNewMessages] = useState([]);

//   // Connect wallet using MetaMask
//   const connectWallet = async () => {
//     try {
//       setError('');
//       setIsLoading(true);
      
//       // Check if MetaMask is installed
//       if (!window.ethereum) {
//         throw new Error('MetaMask is not installed. Please install MetaMask to use this application.');
//       }
      
//       // Request account access
//       const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
//       const account = accounts[0];
      
//       // Create a Web3Provider from MetaMask
//       const provider = new ethers.BrowserProvider(window.ethereum);
//       const signer = await provider.getSigner();
      
//       // Get network and balance information
//       const network = await provider.getNetwork();
//       const balance = await provider.getBalance(account);
      
//       // Update state
//       console.log(network);
//       console.log(balance);
//       setProvider(provider);
//       setSigner(signer);
//       setAccount(account);
//       setNetwork(network.name);
//       setBalance(ethers.formatEther(balance));
//       setIsConnected(true);
//       setSuccess('Wallet connected successfully!');
      
//       // Listen for account changes
//       window.ethereum.on('accountsChanged', handleAccountsChanged);
      
//     } catch (error) {
//       setError(error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Handle account changes
//   const handleAccountsChanged = async (accounts) => {
//     if (accounts.length === 0) {
//       // User disconnected their wallet
//       setIsConnected(false);
//       setAccount('');
//       setBalance('');
//       setContract(null);
//       setIsContractConnected(false);
//     } else {
//       // Account changed, update state
//       const account = accounts[0];
//       setAccount(account);
      
//       if (provider) {
//         const balance = await provider.getBalance(account);
//         setBalance(ethers.utils.formatEther(balance));
//       }
//     }
//   };

//   // Connect to the VehicleMessaging contract
//   const connectToContract = async () => {
//     try {
//       setError('');
//       setIsLoading(true);
      
//       if (!contractAddress) {
//         throw new Error('Please enter a contract address');
//       }
      
//       if (!ethers.isAddress(contractAddress)) {
//         throw new Error('Invalid contract address format');
//       }
      
//       if (!signer) {
//         throw new Error('Please connect your wallet first');
//       }
      
//       // Create contract instance
//       const contractInstance = new ethers.Contract(contractAddress, contractABI, signer);
//       setContract(contractInstance);
//       setIsContractConnected(true);
//       setSuccess('Connected to contract successfully!');
      
//       // Set up event listener for new messages
//       setupMessageListener(contractInstance);
      
//     } catch (error) {
//       setError(error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Set up listener for new messages
//   const setupMessageListener = (contractInstance) => {
//     contractInstance.on("MessageSent", (content, timestamp, sender, latitude, longitude) => {
//       const date = new Date(timestamp);
//       const lat = (latitude / 1000000).toFixed(6);
//       const lng = (longitude / 1000000).toFixed(6);
      
//       const newMsg = {
//         content,
//         time: date.toLocaleString(),
//         sender,
//         location: `${lat}°, ${lng}°`
//       };
      
//       setNewMessages(prev => [newMsg, ...prev]);
//     });
//   };

//   // Send a new message
//   const sendMessage = async () => {
//     try {
//       setError('');
//       setSuccess('');
//       setIsLoading(true);
      
//       if (!newMessage.trim()) {
//         throw new Error('Message cannot be empty');
//       }
      
//       if (!contract) {
//         throw new Error('Contract not connected');
//       }
      
//       // Send transaction
//       const tx = await contract.sendMessage(
//         newMessage,
//         latitude,
//         longitude,
//         {
//           gasLimit: 500000
//         }
//       );
//       console.log(tx);
      
//       setSuccess(`Transaction sent! Hash: ${tx.hash}`);
      
//       // Wait for transaction confirmation
//       await tx.wait();
//       setSuccess('Message sent successfully!');
      
//       // Clear the form
//       setNewMessage('');
      
//     } catch (error) {
//       setError(error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Fetch all messages
//   const fetchAllMessages = async () => {
//     try {
//       setError('');
//       setIsLoading(true);
      
//       if (!contract) {
//         throw new Error('Contract not connected');
//       }
      
//       const rawMessages = await contract.getAllMessages();
      
//       if (rawMessages.length === 0) {
//         setMessages([]);
//         setSuccess('No messages found');
//         return;
//       }
      
//       // Format messages
//       const formattedMessages = rawMessages.map((msg, index) => {
//         const date = new Date(msg.timestamp * 1000);
//         const lat = (msg.location.latitude / 1000000).toFixed(6);
//         const lng = (msg.location.longitude / 1000000).toFixed(6);
        
//         return {
//           index,
//           content: msg.content,
//           time: date.toLocaleString(),
//           sender: msg.sender,
//           location: `${lat}°, ${lng}°`
//         };
//       });
      
//       setMessages(formattedMessages);
//       setSuccess(`Found ${formattedMessages.length} messages`);
      
//     } catch (error) {
//       setError(error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Fetch a specific message
//   const fetchSpecificMessage = async () => {
//     try {
//       setError('');
//       setIsLoading(true);
//       setSpecificMessage(null);
      
//       if (!contract) {
//         throw new Error('Contract not connected');
//       }
      
//       if (isNaN(messageIndex) || messageIndex === '') {
//         throw new Error('Please enter a valid message index');
//       }
      
//       // Call the contract method
//       const [content, timestamp, sender, latitude, longitude] = await contract.getMessage(messageIndex);
      
//       const date = new Date(timestamp * 1000);
//       const lat = (latitude / 1000000).toFixed(6);
//       const lng = (longitude / 1000000).toFixed(6);
      
//       // Format the message
//       const formattedMessage = {
//         index: messageIndex,
//         content: content,
//         time: date.toLocaleString(),
//         sender: sender,
//         location: `${lat}°, ${lng}°`
//       };
      
//       setSpecificMessage(formattedMessage);
//       setSuccess('Message retrieved successfully');
      
//     } catch (error) {
//       if (error.message.includes('Index out of bounds')) {
//         setError('Message index does not exist');
//       } else {
//         setError(error.message);
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="App">
//       <header>
//         <h1>🚗 Vehicle Messaging</h1>
//       </header>
      
//       <main>
//         {/* Connection Section */}
//         <section className="connection-section">
//           <div className="wallet-connection">
//             <h2>Wallet Connection</h2>
//             {!isConnected ? (
//               <button onClick={connectWallet} disabled={isLoading}>
//                 {isLoading ? 'Connecting...' : 'Connect Wallet'}
//               </button>
//             ) : (
//               <div className="wallet-info">
//                 <p><strong>Address:</strong> {account}</p>
//                 <p><strong>Network:</strong> {network}</p>
//                 <p><strong>Balance:</strong> {balance} ETH</p>
//               </div>
//             )}
//           </div>
          
//           <div className="contract-connection">
//             <h2>Contract Connection</h2>
//             {!isContractConnected ? (
//               <div>
//                 <input
//                   type="text"
//                   placeholder="Enter contract address"
//                   value={contractAddress}
//                   onChange={(e) => setContractAddress(e.target.value)}
//                 />
//                 <button 
//                   onClick={connectToContract} 
//                   disabled={!isConnected || isLoading}
//                 >
//                   {isLoading ? 'Connecting...' : 'Connect to Contract'}
//                 </button>
//               </div>
//             ) : (
//               <div className="contract-info">
//                 <p><strong>Contract Address:</strong> {contractAddress}</p>
//                 <p className="success-message">✅ Connected successfully</p>
//               </div>
//             )}
//           </div>
//         </section>
        
//         {/* Error and Success Messages */}
//         {error && <div className="error-message">{error}</div>}
//         {success && <div className="success-message">{success}</div>}
        
//         {/* Contract Interaction Section */}
//         {isContractConnected && (
//           <section className="interaction-section">
//             <div className="tabs">
//               <button 
//                 className={tab === 'send' ? 'active' : ''} 
//                 onClick={() => setTab('send')}
//               >
//                 📨 Send Message
//               </button>
//               <button 
//                 className={tab === 'all' ? 'active' : ''} 
//                 onClick={() => { setTab('all'); fetchAllMessages(); }}
//               >
//                 📋 View All Messages
//               </button>
//               <button 
//                 className={tab === 'specific' ? 'active' : ''} 
//                 onClick={() => setTab('specific')}
//               >
//                 🔍 View Specific Message
//               </button>
//               <button 
//                 className={tab === 'live' ? 'active' : ''} 
//                 onClick={() => setTab('live')}
//               >
//                 📊 Live Messages
//               </button>
//             </div>
            
//             <div className="tab-content">
//               {/* Send Message Tab */}
//               {tab === 'send' && (
//                 <div className="send-message">
//                   <h3>Send a New Message</h3>
//                   <div className="form-group">
//                     <label>Message Content:</label>
//                     <textarea 
//                       value={newMessage}
//                       onChange={(e) => setNewMessage(e.target.value)}
//                       placeholder="Enter your message"
//                     />
//                   </div>
                  
//                   <div className="form-group">
//                     <label>Latitude (scaled by 10^6):</label>
//                     <input 
//                       type="text"
//                       value={latitude}
//                       onChange={(e) => setLatitude(e.target.value)}
//                     />
//                   </div>
                  
//                   <div className="form-group">
//                     <label>Longitude (scaled by 10^6):</label>
//                     <input 
//                       type="text"
//                       value={longitude}
//                       onChange={(e) => setLongitude(e.target.value)}
//                     />
//                   </div>
                  
//                   <button 
//                     onClick={sendMessage}
//                     disabled={isLoading}
//                   >
//                     {isLoading ? 'Sending...' : 'Send Message'}
//                   </button>
//                 </div>
//               )}
              
//               {/* View All Messages Tab */}
//               {tab === 'all' && (
//                 <div className="view-all-messages">
//                   <h3>All Messages</h3>
//                   <button 
//                     onClick={fetchAllMessages}
//                     disabled={isLoading}
//                   >
//                     {isLoading ? 'Loading...' : 'Refresh Messages'}
//                   </button>
                  
//                   {messages.length > 0 ? (
//                     <div className="messages-list">
//                       {messages.map((msg) => (
//                         <div key={msg.index} className="message-card">
//                           <h4>Message #{msg.index}</h4>
//                           <p><strong>Content:</strong> {msg.content}</p>
//                           <p><strong>Time:</strong> {msg.time}</p>
//                           <p><strong>Sender:</strong> {msg.sender}</p>
//                           <p><strong>Location:</strong> {msg.location}</p>
//                         </div>
//                       ))}
//                     </div>
//                   ) : (
//                     <p>No messages found</p>
//                   )}
//                 </div>
//               )}
              
//               {/* View Specific Message Tab */}
//               {tab === 'specific' && (
//                 <div className="view-specific-message">
//                   <h3>View Specific Message</h3>
//                   <div className="form-group">
//                     <label>Message Index:</label>
//                     <input 
//                       type="number"
//                       value={messageIndex}
//                       onChange={(e) => setMessageIndex(e.target.value)}
//                       min="0"
//                     />
//                   </div>
                  
//                   <button 
//                     onClick={fetchSpecificMessage}
//                     disabled={isLoading}
//                   >
//                     {isLoading ? 'Loading...' : 'Fetch Message'}
//                   </button>
                  
//                   {specificMessage && (
//                     <div className="message-card">
//                       <h4>Message #{specificMessage.index}</h4>
//                       <p><strong>Content:</strong> {specificMessage.content}</p>
//                       <p><strong>Time:</strong> {specificMessage.time}</p>
//                       <p><strong>Sender:</strong> {specificMessage.sender}</p>
//                       <p><strong>Location:</strong> {specificMessage.location}</p>
//                     </div>
//                   )}
//                 </div>
//               )}
              
//               {/* Live Messages Tab */}
//               {tab === 'live' && (
//                 <div className="live-messages">
//                   <h3>Live Messages</h3>
//                   <p>Listening for new messages in real-time...</p>
                  
//                   {newMessages.length > 0 ? (
//                     <div className="messages-list">
//                       {newMessages.map((msg, index) => (
//                         <div key={index} className="message-card new">
//                           <h4>New Message</h4>
//                           <p><strong>Content:</strong> {msg.content}</p>
//                           <p><strong>Time:</strong> {msg.time}</p>
//                           <p><strong>Sender:</strong> {msg.sender}</p>
//                           <p><strong>Location:</strong> {msg.location}</p>
//                         </div>
//                       ))}
//                     </div>
//                   ) : (
//                     <p>No new messages yet. They will appear here automatically when received.</p>
//                   )}
//                 </div>
//               )}
//             </div>
//           </section>
//         )}
//       </main>
      
//       <footer>
//         <p>Vehicle Messaging DApp &copy; 2025</p>
//       </footer>
//     </div>
//   );
// }

// export default App;

// App.js
import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import './App.css';

// ABI for the VehicleMessaging contract (same as in your CLI code)
const contractABI = [
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_content",
        "type": "string"
      },
      {
        "internalType": "int256",
        "name": "_latitude",
        "type": "int256"
      },
      {
        "internalType": "int256",
        "name": "_longitude",
        "type": "int256"
      }
    ],
    "name": "sendMessage",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getAllMessages",
    "outputs": [
      {
        "components": [
          {
            "internalType": "string",
            "name": "content",
            "type": "string"
          },
          {
            "internalType": "uint256",
            "name": "timestamp",
            "type": "uint256"
          },
          {
            "internalType": "address",
            "name": "sender",
            "type": "address"
          },
          {
            "components": [
              {
                "internalType": "int256",
                "name": "latitude",
                "type": "int256"
              },
              {
                "internalType": "int256",
                "name": "longitude",
                "type": "int256"
              }
            ],
            "internalType": "struct VehicleMessaging.Coordinate",
            "name": "location",
            "type": "tuple"
          }
        ],
        "internalType": "struct VehicleMessaging.Message[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "index",
        "type": "uint256"
      }
    ],
    "name": "getMessage",
    "outputs": [
      {
        "internalType": "string",
        "name": "content",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "timestamp",
        "type": "uint256"
      },
      {
        "internalType": "address",
        "name": "sender",
        "type": "address"
      },
      {
        "internalType": "int256",
        "name": "latitude",
        "type": "int256"
      },
      {
        "internalType": "int256",
        "name": "longitude",
        "type": "int256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": false,
        "internalType": "string",
        "name": "content",
        "type": "string"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "timestamp",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "sender",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "int256",
        "name": "latitude",
        "type": "int256"
      },
      {
        "indexed": false,
        "internalType": "int256",
        "name": "longitude",
        "type": "int256"
      }
    ],
    "name": "MessageSent",
    "type": "event"
  }
];

function App() {
  // State variables
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState('');
  const [network, setNetwork] = useState('');
  const [balance, setBalance] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [contractAddress, setContractAddress] = useState('');
  const [isContractConnected, setIsContractConnected] = useState(false);
  const [messages, setMessages] = useState([]);
  const [specificMessage, setSpecificMessage] = useState(null);
  const [messageIndex, setMessageIndex] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [latitude, setLatitude] = useState('37774900');
  const [longitude, setLongitude] = useState('-122419400');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [tab, setTab] = useState('send');
  const [newMessages, setNewMessages] = useState([]);

  // Connect wallet using MetaMask
  const connectWallet = async () => {
    try {
      setError('');
      setIsLoading(true);
      
      // Check if MetaMask is installed
      if (!window.ethereum) {
        throw new Error('MetaMask is not installed. Please install MetaMask to use this application.');
      }
      
      // Request account access
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const account = accounts[0];
      
      // Create a Web3Provider from MetaMask
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      
      // Get network and balance information
      const network = await provider.getNetwork();
      const balance = await provider.getBalance(account);
      
      // Update state
      setProvider(provider);
      setSigner(signer);
      setAccount(account);
      setNetwork(network.name);
      setBalance(ethers.formatEther(balance));
      setIsConnected(true);
      setSuccess('Wallet connected successfully!');
      
      // Listen for account changes
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle account changes
  const handleAccountsChanged = async (accounts) => {
    if (accounts.length === 0) {
      // User disconnected their wallet
      setIsConnected(false);
      setAccount('');
      setBalance('');
      setContract(null);
      setIsContractConnected(false);
    } else {
      // Account changed, update state
      const account = accounts[0];
      setAccount(account);
      
      if (provider) {
        const balance = await provider.getBalance(account);
        setBalance(ethers.utils.formatEther(balance));
      }
    }
  };

  // Connect to the VehicleMessaging contract
  const connectToContract = async () => {
    try {
      setError('');
      setIsLoading(true);
      
      if (!contractAddress) {
        throw new Error('Please enter a contract address');
      }
      
      if (!ethers.isAddress(contractAddress)) {
        throw new Error('Invalid contract address format');
      }
      
      if (!signer) {
        throw new Error('Please connect your wallet first');
      }
      
      // Create contract instance
      const contractInstance = new ethers.Contract(contractAddress, contractABI, signer);
      setContract(contractInstance);
      setIsContractConnected(true);
      setSuccess('Connected to contract successfully!');
      
      // Set up event listener for new messages
      setupMessageListener(contractInstance);
      
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Set up listener for new messages
  const setupMessageListener = (contractInstance) => {
    contractInstance.on("MessageSent", (content, timestamp, sender, latitude, longitude) => {
      const date = new Date(timestamp.toNumber() * 1000);
      const lat = (latitude.toNumber() / 1000000).toFixed(6);
      const lng = (longitude.toNumber() / 1000000).toFixed(6);
      
      const newMsg = {
        content,
        time: date.toLocaleString(),
        sender,
        location: `${lat}°, ${lng}°`
      };
      
      setNewMessages(prev => [newMsg, ...prev]);
    });
  };

  // Send a new message
  const sendMessage = async () => {
    try {
      setError('');
      setSuccess('');
      setIsLoading(true);
      
      if (!newMessage.trim()) {
        throw new Error('Message cannot be empty');
      }
      
      if (!contract) {
        throw new Error('Contract not connected');
      }
      
      // Send transaction
      const tx = await contract.sendMessage(
        newMessage,
        latitude,
        longitude,
        {
          gasLimit: 500000
        }
      );
      
      setSuccess(`Transaction sent! Hash: ${tx.hash}`);
      
      // Wait for transaction confirmation
      await tx.wait();
      setSuccess('Message sent successfully!');
      
      // Clear the form
      setNewMessage('');
      
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch all messages
  const fetchAllMessages = async () => {
    try {
      setError('');
      setIsLoading(true);
      
      if (!contract) {
        throw new Error('Contract not connected');
      }
      
      const rawMessages = await contract.getAllMessages();
      
      if (rawMessages.length === 0) {
        setMessages([]);
        setSuccess('No messages found');
        return;
      }
      
      // Format messages
      const formattedMessages = rawMessages.map((msg, index) => {
        const date = new Date(msg.timestamp * 1000);
        const lat = (msg.location.latitude.toNumber() / 1000000).toFixed(6);
        const lng = (msg.location.longitude.toNumber() / 1000000).toFixed(6);
        
        return {
          index,
          content: msg.content,
          time: date.toLocaleString(),
          sender: msg.sender,
          location: `${lat}°, ${lng}°`
        };
      });
      
      setMessages(formattedMessages);
      setSuccess(`Found ${formattedMessages.length} messages`);
      
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch a specific message
  const fetchSpecificMessage = async () => {
    try {
      setError('');
      setIsLoading(true);
      setSpecificMessage(null);
      
      if (!contract) {
        throw new Error('Contract not connected');
      }
      
      if (isNaN(messageIndex) || messageIndex === '') {
        throw new Error('Please enter a valid message index');
      }
      
      // Call the contract method
      const [content, timestamp, sender, latitude, longitude] = await contract.getMessage(messageIndex);
      
      const date = new Date(timestamp.toNumber() * 1000);
      const lat = (latitude.toNumber() / 1000000).toFixed(6);
      const lng = (longitude.toNumber() / 1000000).toFixed(6);
      
      // Format the message
      const formattedMessage = {
        index: messageIndex,
        content: content,
        time: date.toLocaleString(),
        sender: sender,
        location: `${lat}°, ${lng}°`
      };
      
      setSpecificMessage(formattedMessage);
      setSuccess('Message retrieved successfully');
      
    } catch (error) {
      if (error.message.includes('Index out of bounds')) {
        setError('Message index does not exist');
      } else {
        setError(error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header>
        <h1>🚗 Vehicle Messaging</h1>
      </header>
      
      <main>
        {/* Connection Section */}
        <section className="connection-section">
          <div className="wallet-connection">
            <h2>Wallet Connection</h2>
            {!isConnected ? (
              <button onClick={connectWallet} disabled={isLoading}>
                {isLoading ? 'Connecting...' : 'Connect Wallet'}
              </button>
            ) : (
              <div className="wallet-info">
                <p><strong>Address:</strong> {account}</p>
                <p><strong>Network:</strong> {network}</p>
                <p><strong>Balance:</strong> {balance} ETH</p>
              </div>
            )}
          </div>
          
          <div className="contract-connection">
            <h2>Contract Connection</h2>
            {!isContractConnected ? (
              <div>
                <input
                  type="text"
                  placeholder="Enter contract address"
                  value={contractAddress}
                  onChange={(e) => setContractAddress(e.target.value)}
                />
                <button 
                  onClick={connectToContract} 
                  disabled={!isConnected || isLoading}
                >
                  {isLoading ? 'Connecting...' : 'Connect to Contract'}
                </button>
              </div>
            ) : (
              <div className="contract-info">
                <p><strong>Contract Address:</strong> {contractAddress}</p>
                <p className="success-message">✅ Connected successfully</p>
              </div>
            )}
          </div>
        </section>
        
        {/* Error and Success Messages */}
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        {/* Contract Interaction Section */}
        {isContractConnected && (
          <section className="interaction-section">
            <div className="tabs">
              <button 
                className={tab === 'send' ? 'active' : ''} 
                onClick={() => setTab('send')}
              >
                📨 Send Message
              </button>
              <button 
                className={tab === 'all' ? 'active' : ''} 
                onClick={() => { setTab('all'); fetchAllMessages(); }}
              >
                📋 View All Messages
              </button>
              <button 
                className={tab === 'specific' ? 'active' : ''} 
                onClick={() => setTab('specific')}
              >
                🔍 View Specific Message
              </button>
              <button 
                className={tab === 'live' ? 'active' : ''} 
                onClick={() => setTab('live')}
              >
                📊 Live Messages
              </button>
            </div>
            
            <div className="tab-content">
              {/* Send Message Tab */}
              {tab === 'send' && (
                <div className="send-message">
                  <h3>Send a New Message</h3>
                  <div className="form-group">
                    <label>Message Content:</label>
                    <textarea 
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Enter your message"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Latitude (scaled by 10^6):</label>
                    <input 
                      type="text"
                      value={latitude}
                      onChange={(e) => setLatitude(e.target.value)}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Longitude (scaled by 10^6):</label>
                    <input 
                      type="text"
                      value={longitude}
                      onChange={(e) => setLongitude(e.target.value)}
                    />
                  </div>
                  
                  <button 
                    onClick={sendMessage}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              )}
              
              {/* View All Messages Tab */}
              {tab === 'all' && (
                <div className="view-all-messages">
                  <h3>All Messages</h3>
                  <button 
                    onClick={fetchAllMessages}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Loading...' : 'Refresh Messages'}
                  </button>
                  
                  {messages.length > 0 ? (
                    <div className="messages-list">
                      {messages.map((msg) => (
                        <div key={msg.index} className="message-card">
                          <h4>Message #{msg.index}</h4>
                          <p><strong>Content:</strong> {msg.content}</p>
                          <p><strong>Time:</strong> {msg.time}</p>
                          <p><strong>Sender:</strong> {msg.sender}</p>
                          <p><strong>Location:</strong> {msg.location}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>No messages found</p>
                  )}
                </div>
              )}
              
              {/* View Specific Message Tab */}
              {tab === 'specific' && (
                <div className="view-specific-message">
                  <h3>View Specific Message</h3>
                  <div className="form-group">
                    <label>Message Index:</label>
                    <input 
                      type="number"
                      value={messageIndex}
                      onChange={(e) => setMessageIndex(e.target.value)}
                      min="0"
                    />
                  </div>
                  
                  <button 
                    onClick={fetchSpecificMessage}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Loading...' : 'Fetch Message'}
                  </button>
                  
                  {specificMessage && (
                    <div className="message-card">
                      <h4>Message #{specificMessage.index}</h4>
                      <p><strong>Content:</strong> {specificMessage.content}</p>
                      <p><strong>Time:</strong> {specificMessage.time}</p>
                      <p><strong>Sender:</strong> {specificMessage.sender}</p>
                      <p><strong>Location:</strong> {specificMessage.location}</p>
                    </div>
                  )}
                </div>
              )}
              
              {/* Live Messages Tab */}
              {tab === 'live' && (
                <div className="live-messages">
                  <h3>Live Messages</h3>
                  <p>Listening for new messages in real-time...</p>
                  
                  {newMessages.length > 0 ? (
                    <div className="messages-list">
                      {newMessages.map((msg, index) => (
                        <div key={index} className="message-card new">
                          <h4>New Message</h4>
                          <p><strong>Content:</strong> {msg.content}</p>
                          <p><strong>Time:</strong> {msg.time}</p>
                          <p><strong>Sender:</strong> {msg.sender}</p>
                          <p><strong>Location:</strong> {msg.location}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>No new messages yet. They will appear here automatically when received.</p>
                  )}
                </div>
              )}
            </div>
          </section>
        )}
      </main>
      
      <footer>
        <p>Vehicle Messaging DApp &copy; 2025</p>
      </footer>
    </div>
  );
}

export default App;