import { useState } from "react";

const readSavedOrder = () => {
    try {
        return Object.fromEntries(
            Object.entries(window.localStorage).map(([name, amount]) => [name, Number(amount) || 0])
        );
    } catch (error) {
        console.log(error);
        return {};
    }
};

// The order: the amount per dish name. Each dish keeps its own key in localStorage,
// so an order that an earlier version saved still loads.
const useOrder = () => {
    const [order, setOrder] = useState(readSavedOrder);

    const setAmount = (name, amount) => {
        setOrder({ ...order, [name]: amount });
        try {
            window.localStorage.setItem(name, JSON.stringify(amount));
        } catch (error) {
            console.log(error);
        }
    };

    return [order, setAmount];
};

export default useOrder;
