import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Badge } from '../badge';
import { Card } from '../card';
import { Checkbox } from '../checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from './table';

const meta = {
  title: '컴포넌트/Table',
  component: Table,
  tags: ['autodocs'],
  args: {
    caption: '재고 현황',
  },
  argTypes: {
    caption: {
      description:
        '표의 이름이다. 표가 화면보다 넓어 스크롤될 때도 이 이름으로 읽는다.',
    },
    captionHidden: {
      description: '이름을 화면에서 숨기고 스크린 리더에만 알린다.',
    },
  },
  decorators: [
    (Story) => (
      <Card className='max-w-2xl overflow-hidden py-0'>
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const formatNumber = (value: number) => value.toLocaleString('ko-KR');
const formatWon = (value: number) => `${formatNumber(value)}원`;

const products = [
  { name: '무선 키보드', price: 89000, stock: 1204 },
  { name: '모니터 받침대', price: 42500, stock: 86 },
  { name: '노트북 파우치', price: 31900, stock: 7 },
];

export const Default: Story = {
  name: '기본',
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>상품</TableHead>
          <TableHead>상태</TableHead>
          <TableHead numeric>재고</TableHead>
          <TableHead numeric>가격</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map(({ name, price, stock }) => (
          <TableRow key={name}>
            <TableHead scope='row'>{name}</TableHead>
            <TableCell>
              {stock < 10 ? (
                <Badge variant='warning'>부족</Badge>
              ) : (
                <Badge>충분</Badge>
              )}
            </TableCell>
            <TableCell numeric>{formatNumber(stock)}</TableCell>
            <TableCell numeric>{formatWon(price)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

function SelectableTable() {
  const [selected, setSelected] = useState(['모니터 받침대']);
  const allSelected = selected.length === products.length;

  return (
    <Table caption='상품 선택' captionHidden>
      <TableHeader>
        <TableRow>
          <TableHead className='w-px pr-0'>
            <Checkbox
              aria-label='모든 상품 선택'
              checked={
                allSelected || (selected.length > 0 ? 'indeterminate' : false)
              }
              onCheckedChange={() =>
                setSelected(allSelected ? [] : products.map(({ name }) => name))
              }
            />
          </TableHead>
          <TableHead>상품</TableHead>
          <TableHead numeric>재고</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map(({ name, stock }) => {
          const isSelected = selected.includes(name);

          return (
            <TableRow key={name} selected={isSelected}>
              <TableCell className='pr-0'>
                <Checkbox
                  aria-label={`${name} 선택`}
                  checked={isSelected}
                  onCheckedChange={() =>
                    setSelected(
                      isSelected
                        ? selected.filter((item) => item !== name)
                        : [...selected, name],
                    )
                  }
                />
              </TableCell>
              <TableHead scope='row'>{name}</TableHead>
              <TableCell numeric>{formatNumber(stock)}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

export const Selectable: Story = {
  name: '행 선택',
  render: () => <SelectableTable />,
};

const settlements = [
  {
    count: 412,
    date: '12월 1일',
    fee: 918400,
    refund: 320000,
    sales: 27840000,
  },
  { count: 388, date: '12월 8일', fee: 861200, refund: 89000, sales: 26110000 },
  { count: 431, date: '12월 15일', fee: 968700, refund: 0, sales: 29354500 },
];

const sum = (key: 'count' | 'fee' | 'refund' | 'sales') =>
  settlements.reduce((total, settlement) => total + settlement[key], 0);

export const Wide: Story = {
  name: '넓은 표와 합계',
  render: () => (
    <Table caption='12월 정산'>
      <TableHeader>
        <TableRow>
          <TableHead>정산일</TableHead>
          <TableHead numeric>주문</TableHead>
          <TableHead numeric>매출</TableHead>
          <TableHead numeric>환불</TableHead>
          <TableHead numeric>수수료</TableHead>
          <TableHead numeric>입금액</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {settlements.map(({ count, date, fee, refund, sales }) => (
          <TableRow key={date}>
            <TableHead className='whitespace-nowrap' scope='row'>
              {date}
            </TableHead>
            <TableCell numeric>{formatNumber(count)}건</TableCell>
            <TableCell numeric>{formatWon(sales)}</TableCell>
            <TableCell numeric>{formatWon(refund)}</TableCell>
            <TableCell numeric>{formatWon(fee)}</TableCell>
            <TableCell numeric>{formatWon(sales - refund - fee)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope='row'>합계</TableHead>
          <TableCell numeric>{formatNumber(sum('count'))}건</TableCell>
          <TableCell numeric>{formatWon(sum('sales'))}</TableCell>
          <TableCell numeric>{formatWon(sum('refund'))}</TableCell>
          <TableCell numeric>{formatWon(sum('fee'))}</TableCell>
          <TableCell numeric>
            {formatWon(sum('sales') - sum('refund') - sum('fee'))}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
};
