import React from 'react';
import '../styles/Burger.css';

type Ingredient = {
    name: 'Salad' | 'Cheese' | 'Meat' | 'Bacon';
    count: number;
};

type Props = {
    ingredients: Ingredient[];
};

export default function Burger({ ingredients }: Props) {
    const ingredientElements = ingredients.flatMap((ingredient) =>
        Array.from({ length: ingredient.count }, (_, i) => (
            <div key={`${ingredient.name}-${i}`} className={ingredient.name}></div>
        ))
    );

    return (
        <div className="Burger">
            <div className="BreadTop">
                <div className="Seeds1"></div>
                <div className="Seeds2"></div>
            </div>

            {ingredientElements.length > 0 ? ingredientElements : <p>Добавьте ингредиенты!</p>}

            <div className="BreadBottom"></div>
        </div>
    );
}
