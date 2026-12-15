import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { FormField } from '../form-field';
import { Input } from '../input';
import { Select, SelectContent, SelectItem, SelectTrigger } from '../select';
import { Textarea } from '../textarea';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from './dialog';

const meta = {
  title: '컴포넌트/Dialog',
  component: Dialog,
  tags: ['autodocs'],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant='outline'>구성원 내보내기</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>박도윤 님을 내보낼까요?</DialogTitle>
        <DialogDescription>
          내보낸 구성원은 이 스토어의 주문과 설정을 볼 수 없습니다.
        </DialogDescription>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant='outline'>취소</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant='danger'>내보내기</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const WithForm: Story = {
  name: '폼',
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button>구성원 초대</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>구성원 초대</DialogTitle>
        <FormField label='이메일' required>
          <Input type='email' />
        </FormField>
        <FormField label='역할' required>
          <Select>
            <SelectTrigger placeholder='역할을 선택하세요.' />
            <SelectContent>
              <SelectItem value='admin'>관리자</SelectItem>
              <SelectItem value='member'>구성원</SelectItem>
            </SelectContent>
          </Select>
        </FormField>
        <DialogFooter>
          <DialogClose asChild>
            <Button>초대</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

const articles = Array.from({ length: 30 }, (_, index) => index + 1).map(
  (article) => (
    <p key={article}>
      제{article}조. 이용자는 서비스를 이용하면서 관련 법령과 이 약관의 내용을
      지켜야 합니다.
    </p>
  ),
);

export const LongContent: Story = {
  name: '긴 내용',
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant='outline'>약관 보기</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>이용약관</DialogTitle>
        <DialogDescription>서비스 이용 조건을 안내합니다.</DialogDescription>
        <DialogBody>{articles}</DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button>확인</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const LongForm: Story = {
  name: '긴 폼',
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button>상품 등록</Button>
      </DialogTrigger>
      <DialogContent aria-describedby={undefined}>
        <DialogTitle>상품 등록</DialogTitle>
        <DialogBody>
          <form className='grid gap-4' id='product-form'>
            <FormField label='상품 이름' required>
              <Input name='name' />
            </FormField>
            <FormField label='판매가' required>
              <Input inputMode='numeric' name='price' />
            </FormField>
            <FormField label='재고 수량' required>
              <Input inputMode='numeric' name='stock' />
            </FormField>
            <FormField
              description='상품 상세 화면의 맨 위에 나옵니다.'
              label='한 줄 소개'
            >
              <Input name='summary' />
            </FormField>
            <FormField label='상세 설명'>
              <Textarea name='detail' rows={6} />
            </FormField>
            <FormField label='교환과 반품 안내'>
              <Textarea name='returns' rows={6} />
            </FormField>
          </form>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant='outline'>취소</Button>
          </DialogClose>
          <Button form='product-form' type='submit'>
            등록
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const LongContentWithoutBody: Story = {
  name: 'DialogBody 없이 긴 내용',
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant='outline'>약관 보기</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>이용약관</DialogTitle>
        <DialogDescription>서비스 이용 조건을 안내합니다.</DialogDescription>
        {articles}
        <DialogFooter>
          <DialogClose asChild>
            <Button>확인</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
