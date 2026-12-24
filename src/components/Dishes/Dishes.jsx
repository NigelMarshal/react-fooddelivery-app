import React from 'react';
import DishItem from './DishItem/DishItem'

const Dishes = ({ menuItems, menuCategories, query, amountOf, setAmount }) => {
    const dishList = (dishes) => dishes.map((dish) => (
        <DishItem
            key={dish.id}
            menuItems={dish}
            amount={amountOf(dish)}
            onAmountChange={(amount) => setAmount(dish.name, amount)}
        />
    ));

    //Display filtered searched dishes, or all dishes in their respective categories
    const found = menuItems.filter((dish) => dish.name.toLowerCase().includes(query.toLowerCase()));
    const categories = menuCategories
        .map((category) => ({ ...category, dishes: menuItems.filter((dish) => dish.category_id === category.id) }))
        .filter((category) => category.dishes.length > 0);

    return (
        <div className="container mx-auto pt-6" data-testid="dishes">
            <div className=" justify-left max-w-screen-sm mx-auto px-10 pb-5 ">
                {query ? dishList(found) : categories.map((category) => (
                    <React.Fragment key={category.id}>
                        <h2 className="font-semibold text-2xl pt-3">{category.name}</h2>
                        {dishList(category.dishes)}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
}

export default Dishes;
