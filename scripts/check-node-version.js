const requiredMajor = 20;
const currentMajor = Number(process.versions.node.split(".")[0]);

if (currentMajor < requiredMajor) {
  console.error(
    `Node.js ${requiredMajor}+ is required. Current version: ${process.version}.`
  );
  console.error("Run `nvm use` in this project directory, then try again.");
  process.exit(1);
}
