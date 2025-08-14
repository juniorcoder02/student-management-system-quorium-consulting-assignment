require("dotenv").config();
const app = require("./src/app");
const initData = require("./src/config/initData");

const PORT = process.env.PORT;

app.listen(PORT, async () => {
  await initData(); // Local initial data
  console.log(`Server is running on port ${PORT}`);
});
