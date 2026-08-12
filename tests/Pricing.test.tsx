import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Pricing from "@/components/Pricing";

describe("Pricing", () => {
  it("renders every pricing category and the closing note", () => {
    render(<Pricing />);
    expect(screen.getByText("Dubinsko pranje auta")).toBeInTheDocument();
    expect(screen.getByText("Dubinsko pranje namještaja")).toBeInTheDocument();
    expect(screen.getByText("Najam uređaja")).toBeInTheDocument();
    expect(screen.getByText("135€")).toBeInTheDocument();
    expect(screen.getByText(/Ekstra prljav/)).toBeInTheDocument();
  });
});
