require("dotenv").config();

const sequelize = require("./config/database");
require("./models");

const app = require("./app");

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database Connected");

    // await sequelize.sync({ alter: true });
    // console.log("✅ Database Synced");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Database Error:", error);
    process.exit(1);
  }
})();