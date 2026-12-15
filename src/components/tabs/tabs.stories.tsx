import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { FormField } from '../form-field';
import { Input } from '../input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';

const meta = {
  title: '컴포넌트/Tabs',
  component: Tabs,
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
  args: {
    defaultValue: 'description',
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label='상품 정보'>
        <TabsTrigger value='description'>상품 설명</TabsTrigger>
        <TabsTrigger value='delivery'>배송 안내</TabsTrigger>
        <TabsTrigger value='refund'>교환과 환불</TabsTrigger>
        <TabsTrigger disabled value='question'>
          문의
        </TabsTrigger>
      </TabsList>
      <TabsContent value='description'>
        키 간격 19mm, 무게 720g의 무선 키보드입니다. 한 번 충전하면 하루 8시간씩
        석 달 동안 쓸 수 있습니다.
      </TabsContent>
      <TabsContent value='delivery'>
        오후 2시 전에 결제하면 그날 출고합니다. 제주와 도서 산간 지역은 하루 더
        걸립니다.
      </TabsContent>
      <TabsContent value='refund'>
        받은 날부터 7일 안에 신청할 수 있습니다. 포장을 뜯은 상품은 불량일 때만
        교환합니다.
      </TabsContent>
    </Tabs>
  ),
};

export const WithForm: Story = {
  name: '폼',
  args: {
    className: 'max-w-sm',
    defaultValue: 'profile',
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label='계정 설정'>
        <TabsTrigger value='profile'>프로필</TabsTrigger>
        <TabsTrigger value='password'>비밀번호</TabsTrigger>
      </TabsList>
      <TabsContent className='grid gap-4' value='profile'>
        <FormField label='이름'>
          <Input defaultValue='김서연' />
        </FormField>
        <Button className='justify-self-start'>저장</Button>
      </TabsContent>
      <TabsContent className='grid gap-4' value='password'>
        <FormField label='현재 비밀번호'>
          <Input type='password' />
        </FormField>
        <FormField label='새 비밀번호'>
          <Input type='password' />
        </FormField>
        <Button className='justify-self-start'>변경</Button>
      </TabsContent>
    </Tabs>
  ),
};

const regions = [
  '서울',
  '경기',
  '인천',
  '강원',
  '대전과 세종',
  '충청',
  '부산과 울산',
  '대구와 경북',
  '광주와 전라',
  '제주',
];

export const ManyTabs: Story = {
  name: '화면보다 긴 목록',
  args: {
    className: 'max-w-80',
    defaultValue: '제주',
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label='배송 지역'>
        {regions.map((region) => (
          <TabsTrigger key={region} value={region}>
            {region}
          </TabsTrigger>
        ))}
      </TabsList>
      {regions.map((region) => (
        <TabsContent key={region} value={region}>
          {region} 지역의 배송 일정입니다.
        </TabsContent>
      ))}
    </Tabs>
  ),
};
