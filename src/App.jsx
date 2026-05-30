import { useState } from "react";
import { ethers } from "ethers";

const contractAddress = "0x5909Bd4A60067207459908bE30aA51E1A4C24e8A";

const abi = [
  "function createStream(address,uint256) payable",
  "function withdraw(uint256)"
];

function App() {
  const [status, setStatus] = useState("");

  async function connectWallet() {
    if (!window.ethereum) return alert("Install MetaMask");

    await window.ethereum.request({ method: "eth_requestAccounts" });
    setStatus("Wallet Connected");
  }

  async function createStream() {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(contractAddress, abi, signer);

      const tx = await contract.createStream(
        "0x0000000000000000000000000000000000000000",
        1,
        { value: ethers.parseEther("0.01") }
      );

      await tx.wait();
      setStatus("Stream Created 🚀");
    } catch (err) {
      setStatus("Error creating stream");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>FlowPay</h1>

      <button onClick={connectWallet}>Connect Wallet</button>
      <button onClick={createStream}>Create Stream</button>

      <p>{status}</p>
    </div>
  );
}

export default App;
