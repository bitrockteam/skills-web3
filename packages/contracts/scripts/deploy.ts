import { ethers } from "hardhat";

async function main() {
  const factory = await ethers.getContractFactory("SkillRegistry");
  const registry = await factory.deploy();
  await registry.waitForDeployment();

  console.log("SkillRegistry deployed to:", registry.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
