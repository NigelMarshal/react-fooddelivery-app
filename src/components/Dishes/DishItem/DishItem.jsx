import './DishItem.css';
import React, { useRef, useState } from 'react'
import StockAlert from '../../StockAlert/StockAlert'
import dishPrice from '../../../dishPrice'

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

    const dishButton = useRef(null);
    const removeOne = () => {
        setLimitReached(false);
        onAmountChange(amount - 1);
        //The remove button goes away with the last piece: keep the keyboard focus on this dish
        if (amount === 1) dishButton.current.focus();
    }

    return (
        <>
            <div className="relative">
                <button type="button" ref={dishButton} className={amount > 0 ? "py-4 flex w-full text-left dish__item--selected cursor-pointer" : "py-4 flex w-full text-left cursor-pointer"}
                    onClick={addOne}
                    data-testid="dishItems"
                >
                    <span className="block w-9/12">
                        {/* Display the counter for each selected dish */}
                        <span className="block text-xl font-medium text-black semi-bold">{amount > 0 && `${amount}x`} {menuItems.name}</span>
                        <span className="block text-gray pb-5">{menuItems.description}</span>
                        {/* Conditionally rendering the discount */}
                        {
                            (menuItems.discount_rate !== 0) &&
                            <span className="inline-block pr-3 text-black semi-bold"> AED {dishPrice(menuItems)} </span>

                        }
                        <span className={menuItems.discount_rate === 0 ? "pb-5 inline-block" : "pb-5 inline-block line-through text-gray"}>AED {menuItems.price / 100}</span>

                    </span>
                    <span className="block ml-auto">
                        {
                            (menuItems.photo) && <img className="rounded-xl" src={menuItems.photo} width="91" height="91" alt="" />
                        }
                    </span>
                </button>
                {amount > 0 &&
                    <button type="button" className="absolute right-0 bottom-4 w-8 h-8 border-2 rounded-md bg-white text-xl leading-none text-black cursor-pointer"
                        aria-label={`Remove one ${menuItems.name}`}
                        onClick={removeOne}
                    >
                        &minus;
                    </button>
                }
            </div>
            {/* The message stands below the dish: above it, it would move the minus away under a second tap */}
            {limitReached && <StockAlert />}
            <hr className="light-gray" />
        </>
    )
}

export default DishItem
