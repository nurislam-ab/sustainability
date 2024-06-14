import React from 'react';
import { Button } from 'antd';

const GeneratePdfButton = () => {
  const handleGeneratePdf = async () => {
    try {
      const response = await fetch('http://localhost:3001/generate-pdf');
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'page.pdf';
        document.body.appendChild(a); // Required for Firefox
        a.click();
        a.remove(); // Clean up
      } else {
        console.error('Error generating PDF:', response.statusText);
      }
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
