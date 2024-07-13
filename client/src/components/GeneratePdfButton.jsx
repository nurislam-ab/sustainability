//GeneratePdfButton.jsx
import React, { useEffect } from "react";
import { Button, message } from "antd";
import axios from "axios";
import { api } from "../utils/api";

const GeneratePdfButton = ({ id, simulationName }) => {
  useEffect(() => {
    const handleGeneratePdf = async (event) => {
      event.stopPropagation(); // This line stops the event from propagating further

      const hide = message.loading({
        content: "Generating PDF...",
        key: "pdfGeneration",
        duration: 0,
      }); // duration: 0 keeps the message indefinitely
      try {
        // Using the id to construct the URL dynamically
        const response = await api.get(`/generate-pdf/?id=${id}`, {
          responseType: "blob",
          // const response = await axios.get(
          //   `http://localhost:3001/api/generate-pdf/?id=${id}`,
          //   {
          //     responseType: "blob",
        });
        console.log("PDF generation response:", id); // Log the id to the console
        console.log("PDF generation response:", response);

        const url = window.URL.createObjectURL(new Blob([response.data]));
        const a = document.createElement("a");
        a.href = url;
        const fileName = simulationName
          ? `${simulationName.replace(/\s+/g, "-").toLowerCase()}.pdf`
          : `report-${id}.pdf`;
        a.download = fileName;
        document.body.appendChild(a); // Required for Firefox
        a.click();
        a.remove();
        hide();
        message.success({
          content: "PDF generation successful!",
          key: "pdfGeneration",
        });
      } catch (error) {
        hide();
        message.error("PDF generation failed.");
        console.error("Error generating PDF:", error);
      }
    };

    const buttonElement = document.querySelector(`#generate-pdf-button-${id}`);

    if (document.readyState === "complete") {
      buttonElement.addEventListener("click", handleGeneratePdf);
    } else {
      window.addEventListener("load", () => {
        buttonElement.addEventListener("click", handleGeneratePdf);
      });
    }

    // Clean up the event listener when the component is unmounted
    return () => {
      buttonElement.removeEventListener("click", handleGeneratePdf);
    };
  }, [id, simulationName]);

  return (
    <Button id={`generate-pdf-button-${id}`} type="primary">
      Generate PDF
    </Button>
  );
};

export default GeneratePdfButton;
