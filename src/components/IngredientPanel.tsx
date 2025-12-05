import React from 'react';
import IngredientButton from './IngredientButton';

type Ingredient = {
    name: string;
    count: number;
    price: number;
    image: string;
};

type Props = {
    ingredients: Ingredient[];
    onAdd: (name: string) => void;
    onRemove: (name: string) => void;
    onClear: (name: string) => void;
};

const IngredientPanel: React.FC<Props> = ({ ingredients, onAdd, onRemove, onClear }) => {
    return (
        <div>
            {ingredients.map((ingredient) => (
                <IngredientButton
                    key={ingredient.name}
                    ingredient={ingredient}
                    onAdd={() => onAdd(ingredient.name)}
                    onRemove={() => onRemove(ingredient.name)}
                    onClear={() => onClear(ingredient.name)}
                />
            ))}
        </div>
    );
};

export default IngredientPanel;