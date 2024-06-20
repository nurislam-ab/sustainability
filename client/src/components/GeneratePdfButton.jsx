import React from 'react';
import { Button } from 'antd';
import axios from 'axios';

const GeneratePdfButton = ({ id, simulationName }) => { // Accepting simulationName as a prop
  const handleGeneratePdf = async () => {
    try {
      // Using the id to construct the URL dynamically
      const response = await axios.get(`http://localhost:3001/api/generate-pdf/?id=${id}`, {
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement('a');
      a.href = url;
      // Use simulationName for the file name, falling back to id if simulationName is not provided
      const fileName = simulationName ? `${simulationName.replace(/\s+/g, '-').toLowerCase()}.pdf` : `report-${id}.pdf`;
      a.download = fileName;
      document.body.appendChild(a); // Required for Firefox
      a.click();
      a.remove(); // Clean up
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  return (
    <Button type="primary" onClick={handleGeneratePdf}>
      Generate PDF
    </Button>
  );
};

export default GeneratePdfButton;