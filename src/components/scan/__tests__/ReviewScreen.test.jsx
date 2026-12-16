import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { useAppStore } from '../../../store/appStore';
import ReviewScreen from '../ReviewScreen';

const receipt = { merchant: 'Lidl', total: 12, currency: 'EUR', date: '2026-12-16', items: [], category: 'Groceries' };

function Review() {
    const [form, setForm] = useState({
        ...receipt, suggested: receipt.category, total: '12', more: { groupId: null, tags: [] },
    });
    return (
        <ReviewScreen
            result={{ receipt }}
            form={form}
            onChange={setForm}
            accounts={[]}
            transactions={[]}
            groups={[]}
            categoryNames={['Groceries', 'Dining', 'Transport', 'Office supplies']}
        />
    );
}

it('keeps a custom category in view when correcting a scan and changing the merchant', () => {
    useAppStore.setState({ languageCode: 'en' });
    const { unmount } = render(<QueryClientProvider client={new QueryClient()}><Review /></QueryClientProvider>);
    const picker = within(screen.getByTestId('receipt-category'));
    expect(picker.getByRole('button', { pressed: true }).textContent).toBe('Groceries');
    fireEvent.click(picker.getByRole('button', { name: 'All categories' }));
    const list = within(screen.getByRole('dialog', { name: 'All categories' }));
    fireEvent.change(list.getByRole('searchbox'), { target: { value: 'supplies' } });
    fireEvent.click(list.getByRole('button', { name: 'Office supplies' }));
    fireEvent.change(screen.getByLabelText('Where'), { target: { value: 'Aldi' } });
    expect(picker.getByRole('button', { pressed: true }).textContent).toBe('Office supplies');
    expect(picker.queryByText('Suggested')).toBeNull();
    unmount();
});
