import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "기반/디자인 토큰",
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const swatches = [
  { name: "background", className: "bg-background text-foreground" },
  { name: "card", className: "bg-card text-card-foreground" },
  { name: "primary", className: "bg-primary text-primary-foreground" },
  {
    name: "secondary",
    className: "bg-secondary text-secondary-foreground",
  },
  { name: "muted", className: "bg-muted text-muted-foreground" },
  { name: "danger", className: "bg-danger text-danger-foreground" },
] as const;

function TokenGrid({ dark = false }: { dark?: boolean }) {
  return (
    <div className={dark ? "dark" : undefined}>
      <div className="min-h-screen bg-background p-8 text-foreground">
        <h1 className="mb-6 text-2xl font-semibold">시맨틱 색상</h1>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {swatches.map((swatch) => (
            <div
              className={`rounded-lg border border-border p-6 shadow-sm ${swatch.className}`}
              key={swatch.name}
            >
              {swatch.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const Light: Story = {
  render: () => <TokenGrid />,
};

export const Dark: Story = {
  render: () => <TokenGrid dark />,
};
