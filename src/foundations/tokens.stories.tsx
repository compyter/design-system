import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

const meta = {
  title: '기반/디자인 토큰',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const colorGroups = [
  {
    title: '바탕과 글자',
    colors: [
      { name: 'background', role: '화면 바탕' },
      { name: 'foreground', role: '본문 글자' },
      { name: 'card', role: '카드, 입력, 떠 있는 화면의 바탕' },
      { name: 'card-foreground', role: '카드 안의 글자' },
      { name: 'muted', role: '표 머리글, 호버, 중립 배지의 바탕' },
      { name: 'muted-foreground', role: '보조 글자' },
    ],
  },
  {
    title: '선',
    colors: [
      { name: 'border', role: '장식용 구분선' },
      { name: 'input', role: '조작 요소의 경계' },
      { name: 'ring', role: '키보드 포커스' },
    ],
  },
  {
    title: '동작과 선택',
    colors: [
      { name: 'primary', role: '주요 버튼, 선택된 체크박스' },
      { name: 'primary-hover', role: '주요 버튼 호버' },
      { name: 'primary-foreground', role: 'primary 위의 글자' },
      { name: 'selected', role: '선택된 항목의 바탕' },
      { name: 'selected-foreground', role: '선택된 항목의 글자' },
      { name: 'secondary', role: '보조 버튼' },
      { name: 'secondary-hover', role: '보조 버튼 호버' },
      { name: 'secondary-foreground', role: 'secondary 위의 글자' },
    ],
  },
  {
    title: '상태',
    colors: [
      { name: 'danger', role: '오류 글자, 되돌릴 수 없는 동작' },
      { name: 'danger-hover', role: 'danger 버튼 호버' },
      { name: 'danger-foreground', role: 'danger 위의 글자' },
      { name: 'danger-subtle', role: '실패 배지의 바탕' },
      { name: 'success', role: '정상 상태의 글자' },
      { name: 'success-subtle', role: '정상 배지의 바탕' },
      { name: 'warning', role: '확인이 필요한 상태의 글자' },
      { name: 'warning-subtle', role: '주의 배지의 바탕' },
      { name: 'overlay', role: 'Dialog 뒤의 화면을 어둡게 하는 막' },
    ],
  },
];

const typeRoles = [
  {
    className: 'text-title',
    sample: '주문 관리',
    use: '화면 제목, 22px/700',
  },
  {
    className: 'text-heading',
    sample: '배송지 수정',
    use: '구역 제목, 16px/600',
  },
  {
    className: 'text-body',
    sample: '결제가 끝난 주문은 다음 영업일에 발송합니다.',
    use: '본문, 14px/400',
  },
  {
    className: 'text-label',
    sample: '받는 사람',
    use: '레이블, 14px/500',
  },
  {
    className: 'text-label font-semibold',
    sample: '주문 등록',
    use: '버튼, 14px/600',
  },
  {
    className: 'text-caption',
    sample: '전화번호 11자리를 모두 입력하세요.',
    use: '보조 설명과 오류 문구, 13px/400',
  },
  {
    className: 'text-body tabular-nums',
    sample: '128,000원',
    use: '표와 금액의 숫자, 고정폭',
  },
];

const radii = [
  { className: 'rounded-sm', use: '배지, 체크박스, 목록 항목. 4px' },
  { className: 'rounded-md', use: '버튼, 입력. 6px' },
  { className: 'rounded-lg', use: '카드, 떠 있는 화면. 8px' },
];

const shadows = [
  { className: 'shadow-md', use: '목록과 메뉴' },
  { className: 'shadow-lg', use: 'Dialog' },
];

function readToken(name: string) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(`--ds-${name}`)
    .trim();
}

function Section({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className='grid gap-4'>
      <h2 className='border-border border-b pb-2 text-heading'>{title}</h2>
      {children}
    </section>
  );
}

function Tokens() {
  return (
    <div className='mx-auto grid max-w-5xl gap-10 p-8'>
      <h1 className='text-title'>디자인 토큰</h1>

      {colorGroups.map(({ colors, title }) => (
        <Section key={title} title={title}>
          <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {colors.map(({ name, role }) => (
              <li className='flex gap-3' key={name}>
                <span
                  className='size-11 shrink-0 rounded-md border border-border'
                  style={{ backgroundColor: `var(--ds-${name})` }}
                />
                <span className='min-w-0'>
                  <span className='block text-label'>{name}</span>
                  <span className='block text-caption text-muted-foreground'>
                    {role}
                  </span>
                  <code className='text-caption text-muted-foreground'>
                    {readToken(name)}
                  </code>
                </span>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section title='글자'>
        <ul className='grid gap-4'>
          {typeRoles.map(({ className, sample, use }) => (
            <li
              className='grid items-baseline gap-x-6 sm:grid-cols-[1fr_1fr]'
              key={className}
            >
              <span className={className}>{sample}</span>
              <span className='text-caption text-muted-foreground'>
                <code>{className}</code> {use}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title='모서리'>
        <ul className='grid gap-4 sm:grid-cols-3'>
          {radii.map(({ className, use }) => (
            <li
              className={`border border-input bg-card p-4 ${className}`}
              key={className}
            >
              <code className='block'>{className}</code>
              <span className='text-caption text-muted-foreground'>{use}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title='그림자'>
        <ul className='grid gap-6 sm:grid-cols-3'>
          {shadows.map(({ className, use }) => (
            <li
              className={`rounded-lg border border-border bg-card p-4 ${className}`}
              key={className}
            >
              <code className='block'>{className}</code>
              <span className='text-caption text-muted-foreground'>{use}</span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

export const Light: Story = {
  name: '라이트',
  globals: { theme: 'light' },
  render: () => <Tokens />,
};

export const Dark: Story = {
  name: '다크',
  globals: { theme: 'dark' },
  render: () => <Tokens />,
};
