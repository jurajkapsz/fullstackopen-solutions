const PersonForm = ({
  onSubmit,
  newName,
  phoneNumber,
  handleNameChange,
  handlePhoneChange,
}) => (
  <form onSubmit={onSubmit}>
    <p>
      <label htmlFor="nameField">Name:</label>
      <br />
      <input
        type="text"
        name="name"
        id="nameField"
        value={newName}
        onChange={handleNameChange}
        required
      />
    </p>
    <p>
      <label htmlFor="phoneField">Number:</label>
      <br />
      <input
        type="tel"
        name="phone"
        id="phoneField"
        value={phoneNumber}
        onChange={handlePhoneChange}
        required
      />
    </p>
    <div>
      <button>Add</button>
    </div>
  </form>
);

export default PersonForm;
