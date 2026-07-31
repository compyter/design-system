import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Input } from "../input";
import { FormField, useFormFieldContext } from ".";

function ContextProbe() {
  const context = useFormFieldContext();

  return <output>{context?.controlId}</output>;
}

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

    const input = screen.getByRole("textbox", { name: "이메일" });
    expect(input).toHaveAttribute(
      "aria-describedby",
      "email-description email-error",
    );
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "올바른 이메일을 입력하세요.",
    );
  });

  it("공개 훅으로 현재 필드 context를 제공한다", () => {
    render(
      <FormField id="email" label="이메일">
        <ContextProbe />
      </FormField>,
    );

    expect(screen.getByText("email")).toBeInTheDocument();
  });

  it("렌더링되지 않는 description과 error는 상태에 연결하지 않는다", () => {
    render(
      <FormField description="" error={false} id="email" label="이메일">
        <Input />
      </FormField>,
    );

    const input = screen.getByLabelText("이메일");
    expect(input).not.toHaveAttribute("aria-describedby");
    expect(input).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("Input에 지정한 접근성 상태가 context보다 우선한다", () => {
    render(
      <FormField
        description="기본 설명"
        error="기본 오류"
        id="email"
        label="이메일"
        required
      >
        <Input
          aria-describedby="custom-description"
          aria-invalid={false}
          required={false}
        />
      </FormField>,
    );

    const input = screen.getByRole("textbox", { name: "이메일" });
    expect(input).toHaveAttribute("aria-describedby", "custom-description");
    expect(input).toHaveAttribute("aria-invalid", "false");
    expect(input).not.toBeRequired();
    expect(input).not.toHaveClass("border-danger");
  });

  it("id가 없으면 label과 Input에 연결할 id를 생성한다", () => {
    render(
      <FormField label="이메일">
        <Input />
      </FormField>,
    );

    const input = screen.getByLabelText("이메일");
    expect(input).toHaveAttribute("id");
    expect(input.id).toMatch(/^field-/);
    expect(screen.getByText("이메일")).toHaveAttribute("for", input.id);
  });
});
