import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState } from 'react';
import {
  Alert,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  Avatar,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Card,
  CardContent,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EmptyState,
  FormField,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToastProvider,
  useToast,
} from '..';

const meta = {
  title: '예시/구성원 관리',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

type Member = {
  email: string;
  name: string;
  role: '관리자' | '구성원';
};

const initialMembers: Member[] = [
  { email: 'seoyeon@example.com', name: '김서연', role: '관리자' },
  { email: 'doyun@example.com', name: '박도윤', role: '구성원' },
  { email: 'hajun@example.com', name: '이하준', role: '구성원' },
];

const seatLimit = 5;

function MemberMenu({
  member,
  onRemove,
  onToggleRole,
}: {
  member: Member;
  onRemove: () => void;
  onToggleRole: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            aria-label={`${member.name} 관리`}
            ref={triggerRef}
            size='sm'
            variant='outline'
          >
            관리
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end'>
          <DropdownMenuItem onSelect={onToggleRole}>
            {member.role === '관리자' ? '구성원으로 변경' : '관리자로 변경'}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={() => setConfirming(true)}
            variant='danger'
          >
            내보내기
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialog onOpenChange={setConfirming} open={confirming}>
        <AlertDialogContent
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            triggerRef.current?.focus();
          }}
        >
          <AlertDialogTitle>{member.name} 님을 내보낼까요?</AlertDialogTitle>
          <AlertDialogDescription>
            내보낸 구성원은 이 스토어의 주문과 설정을 볼 수 없습니다.
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel asChild>
              <Button variant='outline'>취소</Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button onClick={onRemove} variant='danger'>
                내보내기
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function MemberList() {
  const [members, setMembers] = useState(initialMembers);
  const toast = useToast();

  function toggleRole(member: Member) {
    const role = member.role === '관리자' ? '구성원' : '관리자';
    setMembers((current) =>
      current.map((item) =>
        item.email === member.email ? { ...item, role } : item,
      ),
    );
    toast({
      title: `${member.name} 님의 역할을 ${role}(으)로 바꿨습니다.`,
      variant: 'success',
    });
  }

  function remove(member: Member) {
    const previous = members;
    setMembers(members.filter(({ email }) => email !== member.email));
    toast({
      action: { label: '실행 취소', onClick: () => setMembers(previous) },
      title: `${member.name} 님을 내보냈습니다.`,
    });
  }

  return (
    <div className='grid gap-4'>
      <Progress
        getValueLabel={(value, max) => `${max}명 중 ${value}명`}
        label='사용 중인 자리'
        max={seatLimit}
        value={members.length}
      />
      <Card className='overflow-hidden py-0'>
        {members.length === 0 ? (
          <EmptyState
            action={
              <Button onClick={() => setMembers(initialMembers)}>
                처음 상태로 되돌리기
              </Button>
            }
            title='구성원이 없습니다.'
          />
        ) : (
          <Table caption='구성원 목록' captionHidden>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>역할</TableHead>
                <TableHead>
                  <span className='sr-only'>관리</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member) => (
                <TableRow key={member.email}>
                  <TableHead scope='row'>
                    <div className='flex items-center gap-3'>
                      <Avatar
                        aria-hidden
                        className='max-sm:hidden'
                        name={member.name}
                      />
                      <div>
                        <div className='font-semibold'>{member.name}</div>
                        <div className='text-caption text-muted-foreground'>
                          {member.email}
                        </div>
                      </div>
                    </div>
                  </TableHead>
                  <TableCell>
                    <Badge>{member.role}</Badge>
                  </TableCell>
                  <TableCell className='text-right max-sm:pl-0'>
                    <MemberMenu
                      member={member}
                      onRemove={() => remove(member)}
                      onToggleRole={() => toggleRole(member)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
}

function InviteSettings() {
  return (
    <Card>
      <CardContent className='grid gap-5'>
        <FormField
          description='초대를 수락하면 이 역할로 참여합니다.'
          label='새 구성원의 기본 역할'
        >
          <RadioGroup defaultValue='member'>
            <label className='flex items-center gap-2'>
              <RadioGroupItem value='member' />
              구성원
            </label>
            <label className='flex items-center gap-2'>
              <RadioGroupItem value='admin' />
              관리자
            </label>
          </RadioGroup>
        </FormField>
        <label className='flex items-center justify-between gap-4'>
          구성원이 다른 사람을 초대할 수 있음
          <Switch defaultChecked />
        </label>
      </CardContent>
    </Card>
  );
}

function MemberManagement() {
  return (
    <main className='mx-auto grid max-w-3xl gap-4 p-7'>
      <Breadcrumb>
        <BreadcrumbItem href='#settings'>설정</BreadcrumbItem>
        <BreadcrumbItem aria-current='page'>구성원</BreadcrumbItem>
      </Breadcrumb>
      <h1 className='text-title'>구성원</h1>
      <Alert title='이 요금제는 5명까지 쓸 수 있습니다.'>
        6명부터는 요금제를 바꿔야 초대할 수 있습니다.
      </Alert>
      <Tabs defaultValue='members'>
        <TabsList aria-label='구성원 설정'>
          <TabsTrigger value='members'>목록</TabsTrigger>
          <TabsTrigger value='invite'>초대 설정</TabsTrigger>
        </TabsList>
        <TabsContent value='members'>
          <MemberList />
        </TabsContent>
        <TabsContent value='invite'>
          <InviteSettings />
        </TabsContent>
      </Tabs>
    </main>
  );
}

export const Default: Story = {
  name: '구성원 관리',
  render: () => (
    <ToastProvider>
      <MemberManagement />
    </ToastProvider>
  ),
};
