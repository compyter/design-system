import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormField } from '../form-field';
import { Select, SelectContent, SelectItem, SelectTrigger } from './select';

const meta = {
  title: '컴포넌트/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    children: (
      <>
        <SelectTrigger aria-label='국가' placeholder='국가를 선택하세요.' />
        <SelectContent>
          <SelectItem value='kr'>대한민국</SelectItem>
          <SelectItem value='us'>미국</SelectItem>
          <SelectItem disabled value='jp'>
            일본
          </SelectItem>
        </SelectContent>
      </>
    ),
  },
  argTypes: {
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div className='w-80'>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const Selected: Story = {
  name: '선택됨',
  args: {
    defaultValue: 'kr',
  },
};

export const LongList: Story = {
  name: '긴 목록',
  args: {
    defaultValue: '2000',
    children: (
      <>
        <SelectTrigger aria-label='출생 연도' />
        <SelectContent>
          {Array.from({ length: 100 }, (_, index) => String(2026 - index)).map(
            (year) => (
              <SelectItem key={year} value={year}>
                {year}년
              </SelectItem>
            ),
          )}
        </SelectContent>
      </>
    ),
  },
};

export const Disabled: Story = {
  name: '비활성화',
  args: {
    disabled: true,
  },
};

export const InFormField: Story = {
  name: 'FormField와 함께 사용',
  render: () => (
    <FormField error='국가를 선택하세요.' label='국가' required>
      <Select>
        <SelectTrigger placeholder='국가를 선택하세요.' />
        <SelectContent>
          <SelectItem value='kr'>대한민국</SelectItem>
          <SelectItem value='us'>미국</SelectItem>
        </SelectContent>
      </Select>
    </FormField>
  ),
};
