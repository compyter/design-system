import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { Button, type ButtonSize, type ButtonVariant } from ".";

describe("Button", () => {
  it("공개 variant와 size 타입을 제공한다", () => {
    expectTypeOf<ButtonVariant>().toEqualTypeOf<
      "primary" | "secondary" | "outline" | "ghost" | "danger"
    >();
    expectTypeOf<ButtonSize>().toEqualTypeOf<"sm" | "md" | "lg">();
  });

  it("기본 variant와 size를 적용하고 ref를 전달한다", () => {
    const ref = createRef<HTMLButtonElement>();

    render(<Button ref={ref}>저장</Button>);

    expect(screen.getByRole("button", { name: "저장" })).toHaveClass(
      "bg-primary",
      "h-10",
    );
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("요청한 variant와 size를 적용한다", () => {
    render(
      <Button size="sm" variant="danger">
        삭제
      </Button>,
    );

    expect(screen.getByRole("button", { name: "삭제" })).toHaveClass(
      "bg-danger",
      "h-8",
      "hover:bg-danger-hover",
    );
  });

  it("loading 상태에서는 비활성화되고 클릭되지 않는다", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(
      <Button loading onClick={onClick}>
        저장
      </Button>,
    );

    const button = screen.getByRole("button", { name: "저장" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("loading 상태는 호출자가 aria-busy를 false로 지정해도 유지한다", () => {
    render(
      <Button aria-busy={false} loading>
        저장
      </Button>,
    );

    expect(screen.getByRole("button", { name: "저장" })).toHaveAttribute(
      "aria-busy",
      "true",
    );
  });

  it("loading이 아니면 호출자의 aria-busy 값을 전달한다", () => {
    render(<Button aria-busy={false}>저장</Button>);

    expect(screen.getByRole("button", { name: "저장" })).toHaveAttribute(
      "aria-busy",
      "false",
    );
  });

  it("loading spinner를 흐름에서 분리해 버튼 너비를 유지한다", () => {
    const { container } = render(<Button loading>저장</Button>);
    const content = screen.getByText("저장");
    const spinner = container.querySelector("[aria-hidden='true']");

    expect(screen.getByRole("button", { name: "저장" })).toHaveClass(
      "relative",
    );
    expect(content).toHaveClass("relative", "translate-x-3");
    expect(spinner).toHaveClass(
      "absolute",
      "right-full",
      "mr-2",
      "size-4",
      "motion-reduce:animate-none",
    );
  });
});
