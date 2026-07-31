import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./input";

const meta = {
  title: "컴포넌트/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    "aria-label": "이름",
    placeholder: "이름을 입력하세요.",
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "기본",
};

export const Invalid: Story = {
  name: "오류",
  args: {
    defaultValue: "잘못된 값",
    invalid: true,
  },
};

export const Disabled: Story = {
  name: "비활성화",
  args: {
    disabled: true,
  },
};
