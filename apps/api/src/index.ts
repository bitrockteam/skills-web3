import cors from "cors";
import dotenv from "dotenv";
import { Contract, JsonRpcProvider } from "ethers";
import express from "express";
import abi from "./abi/SkillRegistry.json";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const provider = new JsonRpcProvider(process.env.RPC_URL);
const contract = new Contract(
  process.env.CONTRACT_ADDRESS!,
  abi as any,
  provider
);

app.get("/skills/:address", async (req, res) => {
  try {
    const skills = await contract.getSkillsFor(req.params.address);
    res.json(skills);
  } catch (e) {
    res.status(500).json({ error: e ?? "" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
});
