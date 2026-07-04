import mongoose from "mongoose";
import "dotenv/config";

const dbUrl = `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@${process.env.MONGODB_URI}`;

try {
  mongoose.set("strictQuery", false);
  await mongoose.connect(dbUrl, { family: 4 });
} catch (error) {
  console.error(`Error connecting to database: ${error.message}`);
}

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    minLength: 3,
    maxLength: 30,
    required: true,
  },
  number: {
    type: String,
    maxLength: 20,
    required: true,
    validate: {
      validator: (value) =>
        /^\d{2,3}-\d+$/.test(value) && [...value.match(/\d/g)].length >= 8,
      message:
        "Invalid phone number. Use the format XX-NNNNNN or XXX-NNNNNN, where both parts contain only digits and the total number of digits is at least 8.",
    },
  },
});

contactSchema.set("toJSON", {
  transform: (_document, contact) => {
    contact.id = contact._id.toString();
    delete contact._id;
    delete contact.__v;
  },
});

const Contact = mongoose.model("Contact", contactSchema, "contacts");

export { Contact };
