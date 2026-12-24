import React from 'react';
import { render, screen, cleanup } from '@testing-library/react'
import DishItem from '../Dishes/DishItem/DishItem';
import dishes from './mocks/dishes'

afterEach(() => {
    cleanup();
});

test('Should render dish Items', () => {
    render(<DishItem menuItems={dishes[0]} amount={0} />);
    const dishItems = screen.getByTestId('dishItems');
    expect(dishItems).toBeInTheDocument();
})

test('Dishes should render its content details', () => {
    const { container } = render(
        <DishItem menuItems={dishes[0]} amount={0} />
    );
    expect(container.childNodes).toMatchSnapshot();
})

test('Dishes should show the discounted price', () => {
    render(
        <DishItem menuItems={dishes[0]} amount={0} />
    );
    const price = screen.getByText("AED 50")
    expect(price).toBeInTheDocument()
})

test('Dishes should NOT show discounted price if there is none', () => {
    render(<DishItem menuItems={dishes[1]} amount={0} />)
    expect(screen.getByText("AED 20")).not.toHaveClass('line-through');
    expect(document.querySelector('.line-through')).toBeNull();
})
