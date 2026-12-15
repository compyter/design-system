import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '../checkbox';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './accordion';

const meta = {
  title: '컴포넌트/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  argTypes: {
    type: {
      description:
        'single은 한 번에 하나만 연다. 연 항목을 다시 닫게 하려면 collapsible을 함께 쓴다.',
      control: false,
    },
  },
  decorators: [
    (Story) => (
      <div className='max-w-xl'>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj;

export const Single: Story = {
  name: '하나만 열기',
  render: () => (
    <section className='grid gap-2'>
      <h1 className='text-title'>자주 묻는 질문</h1>
      <Accordion collapsible defaultValue='delivery' type='single'>
        <AccordionItem value='delivery'>
          <AccordionTrigger headingAs='h2'>
            주문하면 언제 도착하나요?
          </AccordionTrigger>
          <AccordionContent>
            오후 2시 전에 결제하면 그날 출고해 보통 다음 날 도착합니다. 제주와
            도서 산간 지역은 하루 더 걸립니다.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value='address'>
          <AccordionTrigger headingAs='h2'>
            결제한 뒤에 배송지를 바꿀 수 있나요?
          </AccordionTrigger>
          <AccordionContent>
            출고 전이면 주문 상세에서 바꿀 수 있습니다. 출고한 뒤에는 택배사에
            직접 요청하세요.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value='refund'>
          <AccordionTrigger headingAs='h2'>
            환불은 며칠 걸리나요?
          </AccordionTrigger>
          <AccordionContent>
            상품을 받아 확인한 날부터 3영업일 안에 결제 수단으로 돌려드립니다.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  ),
};

export const Multiple: Story = {
  name: '여러 개 열기',
  render: () => (
    <Accordion defaultValue={['status', 'payment']} type='multiple'>
      <AccordionItem value='status'>
        <AccordionTrigger>주문 상태</AccordionTrigger>
        <AccordionContent className='grid gap-2'>
          {['결제 대기', '배송 중', '완료'].map((status) => (
            <label className='flex items-center gap-2' key={status}>
              <Checkbox />
              {status}
            </label>
          ))}
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value='payment'>
        <AccordionTrigger>결제 수단</AccordionTrigger>
        <AccordionContent className='grid gap-2'>
          {['신용카드', '계좌 이체'].map((payment) => (
            <label className='flex items-center gap-2' key={payment}>
              <Checkbox />
              {payment}
            </label>
          ))}
        </AccordionContent>
      </AccordionItem>
      <AccordionItem disabled value='warehouse'>
        <AccordionTrigger>출고지</AccordionTrigger>
        <AccordionContent>등록된 출고지가 없습니다.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
