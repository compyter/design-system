import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Input } from "../input";
import { FormField } from "./form-field";

describe("FormField", () => {
  it("label과 required 상태를 Input에 연결한다", () => {
    render(
      <FormField id="email" label="이메일" required>
        <Input />
      </FormField>,
    );

    const input = screen.getByRole("textbox", { name: "이메일" });
    expect(input).toHaveAttribute("id", "email");
    expect(input).toBeRequired();
  });

  it("description과 error를 aria-describedby로 연결한다", () => {
    render(
      <FormField
        description="업무용 이메일을 입력하세요."
        error="올바른 이메일을 입력하세요."
        id="email"
        label="이메일"
      >
        <Input />
      </FormField>,
    );

    const input = screen.getByLabelText("이메일");
    expect(input).toHaveAttribute(
      "aria-describedby",
      "email-description email-error",
    );
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "올바른 이메일을 입력하세요.",
    );
  });
});
