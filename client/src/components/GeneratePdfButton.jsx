import React from 'react';
import { Button, message } from 'antd';
import axios from 'axios';
import { api } from '../utils/api';

const GeneratePdfButton = ({ id, simulationName }) => { // Accepting simulationName as a prop
  const handleGeneratePdf = async (event) => {
    event.stopPropagation(); // This line stops the event from propagating further

    const hide = message.loading({ content: 'Generating PDF...', key: 'pdfGeneration', duration: 0 }); // duration: 0 keeps the message indefinitely
    try {
      // Using the id to construct the URL dynamically
      const response = await api.get(`/generate-pdf/?id=${id}`, {
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement('a');
      a.href = url;
      const fileName = simulationName ? `${simulationName.replace(/\s+/g, '-').toLowerCase()}.pdf` : `report-${id}.pdf`;
      a.download = fileName;
      document.body.appendChild(a); // Required for Firefox
      a.click();
      a.remove();
      hide();
      message.success({ content: "PDF generation successful!", key: 'pdfGeneration' });
    } catch (error) {
      hide(); 
      message.error("PDF generation failed.");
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