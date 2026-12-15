import '#styles.css';
import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  FormField,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@hsdud/design-system';
import { createRoot } from 'react-dom/client';

// @ts-expect-error 없는 variant다. 타입이 any로 바뀌면 이 줄이 실패한다.
export const wrongVariant = <Button variant='rainbow' />;

function App() {
  return (
    <main style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
      <p className='bg-foreground text-background'>
        Tailwind CSS가 있는 앱에서만 바탕이 어둡습니다.
      </p>
      <FormField label='택배사' style={{ width: 240 }}>
        <Select defaultValue='cj'>
          <SelectTrigger />
          <SelectContent>
            <SelectItem value='cj'>CJ대한통운</SelectItem>
            <SelectItem value='hanjin'>한진택배</SelectItem>
          </SelectContent>
        </Select>
      </FormField>
      <Dialog>
        <DialogTrigger asChild>
          <Button>송장 등록</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>송장을 등록할까요?</DialogTitle>
          <DialogDescription>
            등록하면 받는 사람에게 배송 알림을 보냅니다.
          </DialogDescription>
          <DialogBody>
            <p>송장 번호 6408-1127-3305</p>
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant='outline'>취소</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>등록</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(<App />);
}
