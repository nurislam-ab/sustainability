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
