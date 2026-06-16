import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le titre de la page d'accueil", () => {
  render(<App />);
  const brandElement = screen.getAllByText(/Siège/i);
  expect(brandElement.length).toBeGreaterThan(0);
});
