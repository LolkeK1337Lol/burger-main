import React, { useState } from 'react';
import IngredientPanel from './components/IngredientPanel';
import BurgerView from './components/BurgerView';
import './styles/Burger.css';
import saladImg from './assets/tg_image_1700249873.jpeg'
import meatImg from './assets/tg_image_4198548694.jpeg'
import cheeseImg from './assets/tg_image_118280618.jpeg'
import  baconImg from './assets/tg_image_332594007.jpeg'

type Ingredient = {
    name: string;
    count: number;
    price: number;
    image: string;
};

const INITIAL_INGREDIENTS: Ingredient[] = [
    { name: 'Salad', count: 0, price: 80, image: saladImg },
    { name: 'Cheese', count: 0, price: 30, image: cheeseImg },
    { name: 'Meat', count: 0, price: 50, image: meatImg },
    { name: 'Bacon', count: 0, price: 45, image: baconImg },
];

const App: React.FC = () => {
    const [ingredients, setIngredients] = useState<Ingredient[]>(INITIAL_INGREDIENTS);

    const addIngredient = (name: string) => {
        setIngredients((prev) =>
            prev.map((i) =>
                i.name === name ? { ...i, count: i.count + 1 } : i
            )
        );
    };

    const removeIngredient = (name: string) => {
        setIngredients((prev) =>
            prev.map((i) =>
                i.name === name && i.count > 0 ? { ...i, count: i.count - 1 } : i
            )
        );
    };

    const clearIngredient = (name: string) => {
        setIngredients((prev) =>
            prev.map((i) =>
                i.name === name ? { ...i, count: 0 } : i
            )
        );
    };

    const calculateTotal = () => {
        const bunPrice = 30;
        const ingredientsTotal = ingredients.reduce(
            (sum, i) => sum + i.count * i.price,
            0
        );
        return bunPrice + ingredientsTotal;
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>🍔 Собери бургер</h1>
            <h2>💰 Общая цена: {calculateTotal()} сом</h2>
            <BurgerView ingredients={ingredients} />
            <IngredientPanel
                ingredients={ingredients}
                onAdd={addIngredient}
                onRemove={removeIngredient}
                onClear={clearIngredient}
            />
        </div>
    );
};

export default App;