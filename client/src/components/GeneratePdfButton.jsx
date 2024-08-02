import React, { useEffect, useRef } from "react";
import { Button, message } from "antd";
import axios from "axios";
import { api } from "../utils/api";

const GeneratePdfButton = ({ id, simulationName }) => {
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleGeneratePdf = async (event) => {
      event.stopPropagation();

      const hide = message.loading({
        content: "Generating PDF...",
        key: "pdfGeneration",
        duration: 0,
      });

      try {
        const response = await api.get(`/generate-pdf/?id=${id}`, {
          responseType: "blob",
        });

        console.log("PDF generation response:", id);
        console.log("PDF generation response:", response);

        const url = window.URL.createObjectURL(new Blob([response.data]));
        const a = document.createElement("a");
        a.href = url;
        const fileName = simulationName
          ? `${simulationName.replace(/\s+/g, "-").toLowerCase()}.pdf`
          : `report-${id}.pdf`;
        a.download = fileName;
        document.body.appendChild(a);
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
        console.error("Error generating PDF:", error.response.data);
      }
    };

    const buttonElement = buttonRef.current;
    buttonElement.addEventListener("click", handleGeneratePdf);

    return () => {
      buttonElement.removeEventListener("click", handleGeneratePdf);
    };
  }, [id, simulationName]);

  return (
    <Button ref={buttonRef} id={`generate-pdf-button-${id}`} type="primary">
      Generate PDF
    </Button>
  );
};

export default GeneratePdfButton;
