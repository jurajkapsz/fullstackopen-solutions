const Filter = ({ value, handleFilterChange }) => (
  <p>
    <label htmlFor="filterByNameField">Filter by name:</label>
    <br />
    <input
      type="text"
      id="filterByNameField"
      value={value}
      onChange={handleFilterChange}
    />
  </p>
);

export default Filter;
