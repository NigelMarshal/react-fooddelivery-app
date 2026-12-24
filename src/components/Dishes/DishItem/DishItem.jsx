import './DishItem.css';
import React, { useState } from 'react'
import StockAlert from '../../StockAlert/StockAlert'

const DishItem = ({ menuItems, amount, onAmountChange }) => {
    //Notifies when you've hit the order/inventory limit
    const [limitReached, setLimitReached] = useState(false);

    const addOne = () => {
        if (amount < menuItems.stock.availability) {
            onAmountChange(amount + 1);
        } else {
            setLimitReached(true);
        }
    }

    return (
        <>
            {/* Check for inventory/cart status */}
            {limitReached && <StockAlert />}
            <button type="button" className={amount > 0 ? "py-4 flex w-full text-left dish__item--selected cursor-pointer" : "py-4 flex w-full text-left cursor-pointer"}
                onClick={addOne}
                data-testid="dishItems"
            >
                <span className="block w-9/12">
                    {/* Display the counter for each selected dish */}
                    <span className="block text-xl font-medium text-black semi-bold">{amount > 0 && `${amount}x`} {menuItems.name}</span>
                    <span className="block text-gray pb-5">{menuItems.description}</span>
                    {/* Calculating price and conditionally rendering the discount. 
                    Prices are rounded off to the nearest integer */}
                    {
                        (menuItems.discount_rate !== 0) &&
                        <span className="inline-block pr-3 text-black semi-bold"> AED {Math.round((menuItems.price / 100) - (menuItems.discount_rate * (menuItems.price / 100)))} </span>

                    }
                    <span className={menuItems.discount_rate === 0 ? "pb-5 inline-block" : "pb-5 inline-block line-through text-gray"}>AED {menuItems.price / 100}</span>

                </span>
                <span className="block ml-auto">
                    {
                        (menuItems.photo) && <img className="rounded-xl" src={menuItems.photo} width="91" height="91" alt="" />
                    }
                </span>
            </button>
            <hr className="light-gray" />
        </>
    )
}

export default DishItem
