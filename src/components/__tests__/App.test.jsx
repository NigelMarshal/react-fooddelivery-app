import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import App from '../../App'

const dish = (id, name, category_id) => ({
    id, name, category_id, price: 1000, discount_rate: 0, description: '', photo: null, stock: { availability: 5 }
})

afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
});

test('Search shows every matching dish, also two of the same category', async () => {
    vi.stubGlobal('fetch', async () => ({
        json: async () => ({
            categories: [{ id: '1', name: 'Mains' }, { id: '2', name: 'Sides' }],
            items: [dish('1', 'Beef burger', '1'), dish('2', 'Veggie burger', '1'), dish('3', 'Fries', '2')]
        })
    }));
    render(<App />);
    await userEvent.type(await screen.findByPlaceholderText('Search for dishes...'), 'burger');
    expect(screen.getByText(/Beef burger/)).toBeInTheDocument();
    expect(screen.getByText(/Veggie burger/)).toBeInTheDocument();
    expect(screen.queryByText(/Fries/)).toBeNull();
})
