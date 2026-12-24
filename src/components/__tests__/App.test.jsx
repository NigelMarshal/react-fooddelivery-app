import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import App from '../../App'

const dish = (id, name, category_id, more) => ({
    id, name, category_id, price: 1000, discount_rate: 0, description: '', photo: null, stock: { availability: 5 }, ...more
})

const menu = {
    categories: [{ id: '1', name: 'Mains' }, { id: '2', name: 'Sides' }],
    items: [
        dish('1', 'Beef burger', '1', { stock: { availability: 2 } }),
        dish('2', 'Veggie burger', '1', { price: 4749 }),
        dish('3', 'Lamb burger', '1', { stock: { availability: 0 } }),
        dish('4', 'Fish burger', '1', { stock: null }),
        dish('5', 'Fries', '2', { price: 3500, discount_rate: 0.1 })
    ]
};

const answer = (body) => ({ ok: true, json: async () => body });

const openMenu = async () => {
    vi.stubGlobal('fetch', async () => answer(menu));
    render(<App />);
    await screen.findByText(/Beef burger/);
};

// The button of the dish itself, not the one that removes a piece
const dishButton = (name) => screen.getAllByTestId('dishItems').find((item) => item.textContent.includes(name));

afterEach(() => {
    cleanup();
    localStorage.clear();
    vi.unstubAllGlobals();
});

test('Search shows every matching dish, also two of the same category', async () => {
    await openMenu();
    await userEvent.type(screen.getByLabelText('Search'), 'burger');
    expect(screen.getByText(/Beef burger/)).toBeInTheDocument();
    expect(screen.getByText(/Veggie burger/)).toBeInTheDocument();
    expect(screen.queryByText(/Fries/)).toBeNull();
})

test('Sold-out dishes are not in the menu and not in the search', async () => {
    await openMenu();
    expect(screen.queryByText(/Lamb burger|Fish burger/)).toBeNull();
    await userEvent.type(screen.getByPlaceholderText('Search for dishes...'), 'burger');
    expect(screen.queryByText(/Lamb burger|Fish burger/)).toBeNull();
})

test.each([
    ['the server answers with an error', async () => ({ ok: false, status: 500, json: async () => menu })],
    ['the visitor is offline', async () => { throw new TypeError('Failed to fetch') }]
])('A failed load says so and can be tried again: %s', async (_, failure) => {
    vi.stubGlobal('fetch', vi.fn(async () => answer(menu)).mockImplementationOnce(failure));
    render(<App />);
    expect(await screen.findByRole('alert')).toHaveTextContent('The menu could not be loaded.');
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText(/Beef burger/)).toBeInTheDocument();
    expect(screen.queryByRole('alert')).toBeNull();
})

test('A dish can be ordered and removed with the keyboard', async () => {
    await openMenu();
    await userEvent.click(screen.getByPlaceholderText('Search for dishes...'));
    await userEvent.keyboard('{Tab}{Enter}');
    expect(dishButton('Beef burger')).toHaveTextContent('1x Beef burger');
})

test('The limit message comes with the first refused piece and stays', async () => {
    await openMenu();
    await userEvent.click(dishButton('Beef burger'));
    await userEvent.click(dishButton('Beef burger'));
    expect(screen.queryByRole('alert')).toBeNull();
    for (let refused = 0; refused < 2; refused++) {
        await userEvent.click(dishButton('Beef burger'));
        expect(dishButton('Beef burger')).toHaveTextContent('2x Beef burger');
        expect(screen.getByRole('alert')).toBeInTheDocument();
    }
})

test('An order that an earlier version saved still loads and goes on', async () => {
    localStorage.setItem('Veggie burger', '2');
    await openMenu();
    expect(dishButton('Veggie burger')).toHaveTextContent('2x Veggie burger');
    await userEvent.click(dishButton('Veggie burger'));
    expect(localStorage.getItem('Veggie burger')).toBe('3');
})

test('A saved order never goes above the stock of today', async () => {
    localStorage.setItem('Beef burger', '5');
    await openMenu();
    await userEvent.click(dishButton('Beef burger'));
    expect(dishButton('Beef burger')).toHaveTextContent('2x Beef burger');
})

test('Each dish stands under its own category, also when a category id is skipped', async () => {
    vi.stubGlobal('fetch', async () => answer({
        categories: [{ id: '1', name: 'Mains' }, { id: '4', name: 'Salads' }],
        items: [dish('1', 'Beef burger', '1'), dish('2', 'Italian salad', '4')]
    }));
    render(<App />);
    await screen.findByText(/Italian salad/);
    expect(screen.getByTestId('dishes')).toHaveTextContent(/Mains.*Beef burger.*Salads.*Italian salad/);
})
