import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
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
});
