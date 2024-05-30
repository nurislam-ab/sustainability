import { render, screen } from "@testing-library/react";
import { createRoot } from "react-dom/client";
import App from "./App";

test("renders learn react link", () => {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  root.render(<App />);

  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();

  // Clean up after the test
  root.unmount();
  document.body.removeChild(container);
});
