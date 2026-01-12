import React from "react";

function AddItemForm({ inputValue, setInputValue, onSubmit, activeTab }) {
  return (
    <form onSubmit={onSubmit}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={`Add a new ${activeTab.slice(0, -1)}...`}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddItemForm;
