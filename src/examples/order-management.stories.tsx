import type { Meta, StoryObj } from '@storybook/react-vite';
import { type FormEvent, useState } from 'react';
import {
  Badge,
  type BadgeVariant,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  FormField,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Textarea,
} from '..';
import { cn } from '../lib/cn';

const meta = {
  title: '예시/주문 관리',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

type OrderStatus = '결제 대기' | '배송 중' | '완료' | '결제 실패';

type Order = {
  amount: number;
  customer: string;
  id: number;
  item: string;
  status: OrderStatus;
};

const statusVariants: Record<OrderStatus, BadgeVariant> = {
  '결제 대기': 'warning',
  '배송 중': 'success',
  완료: 'secondary',
  '결제 실패': 'danger',
};

const filters = ['전체', '결제 대기', '배송 중', '완료'] as const;

const prices: Record<string, number> = {
  '무선 키보드': 89000,
  '모니터 받침대': 42500,
  '노트북 파우치': 31900,
};

const initialOrders: Order[] = [
  {
    amount: 128000,
    customer: '김서연',
    id: 1,
    item: '무선 키보드 외 1건',
    status: '배송 중',
  },
  {
    amount: 42500,
    customer: '박도윤',
    id: 2,
    item: '모니터 받침대',
    status: '결제 실패',
  },
  {
    amount: 31900,
    customer: '이하준',
    id: 3,
    item: '노트북 파우치',
    status: '완료',
  },
  {
    amount: 1089000,
    customer: '최지우',
    id: 4,
    item: '사무용 의자 외 3건',
    status: '결제 대기',
  },
];

function NewOrderDialog({
  onCreate,
}: {
  onCreate: (order: Pick<Order, 'customer' | 'item'>) => void;
}) {
  const [open, setOpen] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onCreate({
      customer: String(data.get('customer')),
      item: String(data.get('item')),
    });
    setOpen(false);
  }

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger asChild>
        <Button>주문 등록</Button>
      </DialogTrigger>
      <DialogContent aria-describedby={undefined}>
        <DialogTitle>주문 등록</DialogTitle>
        <form className='grid gap-4' onSubmit={handleSubmit}>
          <FormField label='주문자' required>
            <Input autoComplete='off' name='customer' />
          </FormField>
          <FormField label='상품' required>
            <Select defaultValue='무선 키보드' name='item'>
              <SelectTrigger />
              <SelectContent>
                {Object.keys(prices).map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
          <FormField
            description='배송 기사에게 전달됩니다.'
            label='배송 요청 사항'
          >
            <Textarea name='request' />
          </FormField>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant='outline'>취소</Button>
            </DialogClose>
            <Button type='submit'>등록</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function OrderTable({ orders }: { orders: Order[] }) {
  return (
    <Card className='overflow-hidden py-0'>
      <table className='w-full'>
        <thead className='bg-muted text-left text-caption text-muted-foreground'>
          <tr>
            <th className='px-4 py-2 font-medium' scope='col'>
              주문자
            </th>
            <th className='px-4 py-2 font-medium' scope='col'>
              상태
            </th>
            <th className='px-4 py-2 text-right font-medium' scope='col'>
              금액
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map(({ amount, customer, id, item, status }) => (
            <tr className='border-border border-t' key={id}>
              <td className='px-4 py-2'>
                <div className='font-semibold'>{customer}</div>
                <div className='text-caption text-muted-foreground'>{item}</div>
              </td>
              <td className='px-4 py-2'>
                <Badge variant={statusVariants[status]}>{status}</Badge>
              </td>
              <td className='whitespace-nowrap px-4 py-2 text-right tabular-nums'>
                {amount.toLocaleString('ko-KR')}원
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function AddressForm() {
  const [phone, setPhone] = useState('010-1234');
  const [saved, setSaved] = useState(false);
  const isComplete = phone.replace(/\D/g, '').length === 11;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(isComplete);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle as='h2'>배송지 수정</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className='grid gap-4'
          onChange={() => setSaved(false)}
          onSubmit={handleSubmit}
        >
          <FormField label='받는 사람'>
            <Input defaultValue='김서연' name='recipient' />
          </FormField>
          <FormField
            error={
              isComplete ? undefined : '전화번호 11자리를 모두 입력하세요.'
            }
            label='연락처'
          >
            <Input
              inputMode='tel'
              name='phone'
              onChange={(event) => setPhone(event.target.value)}
              value={phone}
            />
          </FormField>
          <label className='flex items-center gap-2'>
            <Checkbox defaultChecked name='default' />
            기본 배송지로 저장
          </label>
          <div className='flex items-center gap-2'>
            <Button type='submit'>저장</Button>
            <Button
              onClick={() => {
                setPhone('010-1234');
                setSaved(false);
              }}
              type='reset'
              variant='outline'
            >
              되돌리기
            </Button>
            <span className='text-caption text-muted-foreground' role='status'>
              {saved ? '배송지를 저장했습니다.' : null}
            </span>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function OrderManagement() {
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState<(typeof filters)[number]>('전체');

  return (
    <main className='mx-auto grid max-w-5xl gap-4 p-7'>
      <header className='flex items-center justify-between gap-4'>
        <h1 className='text-title'>주문</h1>
        <NewOrderDialog
          onCreate={({ customer, item }) =>
            setOrders([
              {
                amount: prices[item],
                customer,
                id: orders.length + 1,
                item,
                status: '결제 대기',
              },
              ...orders,
            ])
          }
        />
      </header>
      <fieldset className='flex flex-wrap gap-1'>
        <legend className='sr-only'>주문 상태</legend>
        {filters.map((name) => (
          <Button
            aria-pressed={filter === name}
            className={cn(
              'px-2.5',
              filter === name
                ? 'bg-selected text-selected-foreground hover:bg-selected'
                : 'font-medium text-muted-foreground',
            )}
            key={name}
            onClick={() => setFilter(name)}
            size='sm'
            variant='ghost'
          >
            {name}
          </Button>
        ))}
      </fieldset>
      <div className='grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]'>
        <OrderTable
          orders={orders.filter(
            ({ status }) => filter === '전체' || filter === status,
          )}
        />
        <AddressForm />
      </div>
    </main>
  );
}

export const Default: Story = {
  name: '주문 관리',
  render: () => <OrderManagement />,
};
