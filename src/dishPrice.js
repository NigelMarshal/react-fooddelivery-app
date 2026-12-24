// What one piece costs in AED, as the menu shows it: a discounted price is rounded off to the nearest integer
const dishPrice = ({ price, discount_rate }) =>
    discount_rate === 0 ? price / 100 : Math.round((price / 100) - (discount_rate * (price / 100)));

export default dishPrice;
