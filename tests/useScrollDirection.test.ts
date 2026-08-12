import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useScrollDirection } from "@/hooks/useScrollDirection";

function setScrollY(y: number) {
  Object.defineProperty(window, "scrollY", { value: y, writable: true });
  window.dispatchEvent(new Event("scroll"));
}

describe("useScrollDirection", () => {
  it("starts as up", () => {
    const { result } = renderHook(() => useScrollDirection());
    expect(result.current).toBe("up");
  });

  it("reports down after scrolling down past the threshold", () => {
    const { result } = renderHook(() => useScrollDirection());
    act(() => setScrollY(120));
    expect(result.current).toBe("down");
  });

  it("reports up after scrolling back up", () => {
    const { result } = renderHook(() => useScrollDirection());
    act(() => setScrollY(200));
    act(() => setScrollY(50));
    expect(result.current).toBe("up");
  });
});
