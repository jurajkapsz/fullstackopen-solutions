const mongoose = require("mongoose");

require("dotenv").config({ quiet: true });

const dbUrl = `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@${process.env.MONGODB_URI}`;

mongoose.set("strictQuery", false);
mongoose.connect(dbUrl, { family: 4 }).catch((error) => {
  console.error(`Error: ${error.message}`);
});

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    minLength: 3,
    required: true,
  },
  number: String,
});

contactSchema.set("toJSON", {
  transform: (_document, contact) => {
    contact.id = contact._id.toString();
    delete contact._id;
    delete contact.__v;
  },
});

module.exports = mongoose.model("Contact", contactSchema, "contacts");
