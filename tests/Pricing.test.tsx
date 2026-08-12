import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Pricing from "@/components/Pricing";
import { pricingCategories, pricingNote } from "@/lib/pricing";

describe("Pricing", () => {
  it("renders every pricing category, item name, item price, and the closing note", () => {
    render(<Pricing />);

    for (const category of pricingCategories) {
      expect(screen.getByText(category.title)).toBeInTheDocument();
      for (const item of category.items) {
        expect(screen.getAllByText(item.name).length).toBeGreaterThan(0);
        expect(screen.getAllByText(item.price).length).toBeGreaterThan(0);
      }
    }

    expect(screen.getByText(pricingNote)).toBeInTheDocument();
  });
});
