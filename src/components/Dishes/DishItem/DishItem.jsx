import './DishItem.css';
import React, { useState } from 'react'
import StockAlert from '../../StockAlert/StockAlert'
import useLocalStorage from '../../../hooks/useLocalStorage'

const DishItem = ({ menuItems }) => {

    const [selected, setSelected] = useState();
    const [selectedCount, setSelectedCount] = useLocalStorage(menuItems.name, 0);
    const [isOpen, setIsOpen] = useState(false);

    const handleMenuItem = () => {
        //On click toggle selector
        setSelected(true);
        //Per click, this goes down until it runs out for that item
        if (menuItems.dishesInStock) {
            menuItems.dishesInStock -= 1;
            setSelectedCount(selectedCount + 1)
        }
        //Toggle a modal that notifies when you've hit the order/inventory limit
        if (menuItems.dishesInStock === 0) {
            togglePopup();
        }
    }

    const togglePopup = () => {
        setIsOpen(!isOpen);
    }
    return (
        <>
            {/* Check for inventory/cart status */}
            {isOpen && <StockAlert />}
            <button type="button" className={selected || selectedCount > 0 ? "py-4 flex w-full text-left dish__item--selected cursor-pointer" : "py-4 flex w-full text-left cursor-pointer"}
                onClick={handleMenuItem}
                data-testid="dishItems"
            >
                <span className="block w-9/12">
                    {/* Display the counter for each selected dish */}
                    <span className="block text-xl font-medium text-black semi-bold">{(selectedCount !== 0) && `${selectedCount}x`} {menuItems.name}</span>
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
