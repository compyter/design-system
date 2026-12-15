import { render, screen } from '@testing-library/react';
import type { ComponentPropsWithoutRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Input } from '../input';
import { FormField, useFormFieldContext } from '.';
import { useFormFieldControl } from './use-form-field-control';

function ContextProbe() {
  const context = useFormFieldContext();

  return <output>{context?.controlId}</output>;
}

function GroupControl(props: ComponentPropsWithoutRef<'div'>) {
  const { fieldProps, labelId, required } = useFormFieldControl(props);

  return (
    <div
      {...props}
      {...fieldProps}
      aria-labelledby={labelId}
      aria-required={required}
      role='radiogroup'
    />
  );
}

describe('FormField', () => {
  it('label과 required 상태를 Input에 연결한다', () => {
    render(
      <FormField id='email' label='이메일' required>
        <Input />
      </FormField>,
    );

    const input = screen.getByRole('textbox', { name: '이메일' });
    expect(input).toHaveAttribute('id', 'email');
    expect(input).toBeRequired();
  });

  it('description과 error를 aria-describedby로 연결한다', () => {
    render(
      <FormField
        description='업무용 이메일을 입력하세요.'
        error='올바른 이메일을 입력하세요.'
        id='email'
        label='이메일'
      >
        <Input />
      </FormField>,
    );

    const input = screen.getByRole('textbox', { name: '이메일' });
    expect(input).toHaveAttribute(
      'aria-describedby',
      'email-description email-error',
    );
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent(
      '올바른 이메일을 입력하세요.',
    );
  });

  it('공개 훅으로 현재 필드 context를 제공한다', () => {
    render(
      <FormField id='email' label='이메일'>
        <ContextProbe />
      </FormField>,
    );

    expect(screen.getByText('email')).toBeInTheDocument();
  });

  it('렌더링되지 않는 description과 error는 상태에 연결하지 않는다', () => {
    render(
      <FormField description='' error={false} id='email' label='이메일'>
        <Input />
      </FormField>,
    );

    const input = screen.getByLabelText('이메일');
    expect(input).not.toHaveAttribute('aria-describedby');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('Input에 지정한 접근성 상태가 context보다 우선한다', () => {
    render(
      <FormField
        description='기본 설명'
        error='기본 오류'
        id='email'
        label='이메일'
        required
      >
        <Input
          aria-describedby='custom-description'
          aria-invalid={false}
          required={false}
        />
      </FormField>,
    );

    const input = screen.getByRole('textbox', { name: '이메일' });
    expect(input).toHaveAttribute('aria-describedby', 'custom-description');
    expect(input).toHaveAttribute('aria-invalid', 'false');
    expect(input).not.toBeRequired();
    expect(input).not.toHaveClass('border-danger');
  });

  it('id가 없으면 label과 Input에 연결할 id를 생성한다', () => {
    render(
      <FormField label='이메일'>
        <Input />
      </FormField>,
    );

    const input = screen.getByLabelText('이메일');
    expect(input).toHaveAttribute('id');
    expect(input.id).toMatch(/^field-/);
    expect(screen.getByText('이메일')).toHaveAttribute('for', input.id);
  });

  it('네이티브 label을 쓸 수 없는 그룹 컨트롤도 이름, 설명, 오류를 얻는다', () => {
    render(
      <FormField
        description='도서 산간 지역은 하루 더 걸립니다.'
        error='배송 방법을 선택하세요.'
        label='배송 방법'
        required
      >
        <GroupControl />
      </FormField>,
    );

    const group = screen.getByRole('radiogroup', { name: '배송 방법' });
    expect(group).toBeRequired();
    expect(group).toBeInvalid();
    expect(group).toHaveAccessibleDescription(
      '도서 산간 지역은 하루 더 걸립니다. 배송 방법을 선택하세요.',
    );
  });

  it('그룹 컨트롤에 지정한 이름이 FormField의 label보다 우선한다', () => {
    render(
      <>
        <h2 id='delivery'>새벽 배송</h2>
        <FormField label='배송 방법'>
          <GroupControl aria-labelledby='delivery' />
        </FormField>
        <FormField label='결제 방법'>
          <GroupControl aria-label='간편 결제' />
        </FormField>
      </>,
    );

    expect(
      screen.getByRole('radiogroup', { name: '새벽 배송' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('radiogroup', { name: '간편 결제' }),
    ).toBeInTheDocument();
  });
});
