import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Input } from "./input";

describe("Input", () => {
  it("네이티브 속성과 ref를 전달한다", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input aria-label="이름" placeholder="이름" ref={ref} />);

    expect(screen.getByLabelText("이름")).toHaveAttribute(
      "placeholder",
      "이름",
    );
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it("invalid 상태를 스타일과 접근성 속성으로 노출한다", () => {
    render(<Input aria-label="이메일" invalid />);

    expect(screen.getByLabelText("이메일")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(screen.getByLabelText("이메일")).toHaveClass("border-danger");
  });
});
