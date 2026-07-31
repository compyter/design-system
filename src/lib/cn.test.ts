import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("조건에 따라 클래스를 결합한다", () => {
    expect(cn("base", false && "hidden", { active: true })).toBe(
      "base active",
    );
  });

  it("충돌하는 Tailwind 클래스는 마지막 값만 유지한다", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });
});
