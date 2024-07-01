// src/components/ImportComponentForm.js
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { importComponents } from "../actions/importActions";

const ImportComponentForm = () => {
  const [file, setFile] = useState(null);
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.component);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (file) {
      dispatch(importComponents(file));
    } else {
      alert("Please select a file to upload.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="file">Upload File:</label>
        <input
          type="file"
          id="file"
          accept=".xlsx"
          onChange={handleFileChange}
        />
      </div>
      <button type="submit" disabled={loading}>
        Import Components
      </button>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && !error && <p>Import completed successfully</p>}
    </form>
  );
};

export default ImportComponentForm;
