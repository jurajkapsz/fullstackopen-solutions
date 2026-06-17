const mongoose = require("mongoose");

require("dotenv").config({ quiet: true });

if (process.argv.length < 3) {
  console.log("Usage: node mongo.js <db_password> [<name> <number>]");
  process.exit(1);
}

const dbPassword = process.argv[2];
const contactName = process.argv[3] || undefined;
const contactPhoneNumber = process.argv[4] || undefined;

const dbUrl = `mongodb+srv://${process.env.MONGODB_USERNAME}:${dbPassword}@${process.env.MONGODB_URI}`;

const contactSchema = new mongoose.Schema({
  name: String,
  number: String,
});

const Contact = mongoose.model("Contact", contactSchema, "contacts");

mongoose.set("strictQuery", false);
mongoose
  .connect(dbUrl, { family: 4 })
  .then(() => performDbAction(contactName, contactPhoneNumber))
  .catch((error) => {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => {
    mongoose.connection.close();
  });

function performDbAction(contactName, contactPhoneNumber) {
  if (contactName) {
    return saveContact(contactName, contactPhoneNumber);
  } else {
    return listAllContacts();
  }
}

function saveContact(name, number) {
  const contact = new Contact({ name, number });
  return contact.save().then((result) => {
    console.log(`added ${result.name} number ${result.number} to phonebook`);
  });
}

function listAllContacts() {
  return Contact.find({}).then((contacts) => {
    console.log("phonebook:");
    contacts.forEach((contact) => {
      console.log(`${contact.name} ${contact.number}`);
    });
  });
}
