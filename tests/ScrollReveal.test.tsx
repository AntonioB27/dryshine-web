import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ScrollReveal from "@/components/ScrollReveal";

describe("ScrollReveal", () => {
  it("renders its children", () => {
    render(
      <ScrollReveal>
        <p>Sadržaj</p>
      </ScrollReveal>
    );
    expect(screen.getByText("Sadržaj")).toBeInTheDocument();
  });
});
