// import React from 'react';
// import { Button } from 'antd';

// const GeneratePdfButton = () => {
//   const handleGeneratePdf = async () => {

//     try {
//       const response = await fetch('http://localhost:3001/generate-pdf');
//       if (response.ok) {
//         const blob = await response.blob();
//         const url = window.URL.createObjectURL(blob);
//         const a = document.createElement('a');
//         a.href = url;
//         a.download = 'page.pdf';
//         document.body.appendChild(a); // Required for Firefox
//         a.click();
//         a.remove(); // Clean up
//       } else {
//         console.error('Error generating PDF:', response.statusText);
//       }
//     } catch (error) {
//       console.error('Error generating PDF:', error);
//     }
//   };

//   return (
//     <Button type="primary" onClick={handleGeneratePdf}>
//       Generate PDF
//     </Button>
//   );
// };

// export default GeneratePdfButton;


// import React from 'react';
// import { Button } from 'antd';
// const puppeteer = require('puppeteer');

// const GeneratePdfButton = () => {
//   const handleGeneratePdf = async () => {
//     try {
//       const browser = await puppeteer.launch({
//         //executablePath: '/path/to/your/chromium', // Specify the Chromium executable path
//         headless: true,
//         args: ["--no-sandbox", "--disable-setuid-sandbox"],
//       });
//       const page = await browser.newPage();
//       await page.goto("http://localhost:3000/pdf", {
//         waitUntil: "networkidle2",
//       });

//       const pdfBuffer = await page.pdf({
//         format: "A4",
//         printBackground: true,
//       });

//       const blob = new Blob([pdfBuffer], { type: 'application/pdf' });
//       const url = window.URL.createObjectURL(blob);
//       const a = document.createElement('a');
//       a.href = url;
//       a.download = 'reportrrr.pdf';
//       document.body.appendChild(a); // Required for Firefox
//       a.click();
//       a.remove(); // Clean up

//       await browser.close();
//     } catch (error) {
//       console.error('Error generating PDF:', error);
//     }
//   };

//   return (
//     <Button type="primary" onClick={handleGeneratePdf}>
//       Generate PDF
//     </Button>
//   );
// };

// export default GeneratePdfButton;




// const puppeteer = require('puppeteer');

// (async () => {
//   try {
//     const browser = await puppeteer.launch({
//       headless: true,
//       args: ["--no-sandbox", "--disable-setuid-sandbox"],
//     });
//     const page = await browser.newPage();
//     await page.goto("http://localhost:3000/pdf", {
//       waitUntil: "networkidle2",
//     });

//     // Take a screenshot to verify page load
//     //await page.screenshot({ path: 'screenshot.png' });
//     const pdfBuffer = await page.pdf({
//       format: "A4",
//       printBackground: true,
//     });

//     const fs = require('fs');
//     fs.writeFileSync('report.pdf', pdfBuffer);

//     await browser.close();
//     console.log("PDF generated and saved as report.pdf");
//   } catch (error) {
//     console.error("Error generating PDF:", error);
//   }
// })();


import React from 'react';
import { Button } from 'antd';
import axios from 'axios';

const GeneratePdfButton = () => {
  const handleGeneratePdf = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/generate-pdf', {
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'report.pdf';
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
