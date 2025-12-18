async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);

  // 1) Deploy OliveData
  const OliveData = await ethers.getContractFactory("OliveData");
  const data = await OliveData.deploy();
  await data.waitForDeployment();
  const dataAddr = await data.getAddress();

  // 2) Deploy FarmerActions(data)
  const FarmerActions = await ethers.getContractFactory("FarmerActions");
  const farmer = await FarmerActions.deploy(dataAddr);
  await farmer.waitForDeployment();
  const farmerAddr = await farmer.getAddress();

  // 3) Deploy PressActions(data)
  const PressActions = await ethers.getContractFactory("PressActions");
  const press = await PressActions.deploy(dataAddr);
  await press.waitForDeployment();
  const pressAddr = await press.getAddress();

  // 4) Deploy UserViewer(data)
  const UserViewer = await ethers.getContractFactory("UserViewer");
  const viewer = await UserViewer.deploy(dataAddr);
  await viewer.waitForDeployment();
  const viewerAddr = await viewer.getAddress();

  // 5) Authorize controllers
  await (await data.addController(farmerAddr)).wait();
  await (await data.addController(pressAddr)).wait();

  console.log("OliveData:", dataAddr);
  console.log("FarmerActions:", farmerAddr);
  console.log("PressActions:", pressAddr);
  console.log("UserViewer:", viewerAddr);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
