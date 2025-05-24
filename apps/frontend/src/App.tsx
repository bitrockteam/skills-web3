import { BrowserProvider } from "ethers/providers";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [address, setAddress] = useState<string>("");
  const [skills, setSkills] = useState<any[]>([]);

  const connectWallet = async () => {
    if ((window as any).ethereum) {
      const provider = new BrowserProvider((window as any).ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const addr = await signer.getAddress();
      setAddress(addr);
    }
  };
  const fetchSkills = async () => {
    const res = await fetch(`http://localhost:3001/skills/${address}`);
    const data = await res.json();
    setSkills(data);
  };

  useEffect(() => {
    if (address) fetchSkills();
  }, [address]);

  return (
    <div className="App">
      <button onClick={connectWallet}>Connect Wallet</button>
      <h2>Address: {address}</h2>
      <ul>
        {skills.map((skill, idx) => (
          <li key={idx}>
            {skill.name} (ID: {skill.id})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
