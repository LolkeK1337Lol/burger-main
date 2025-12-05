import React from 'react';

type Ingredient = {
    name: string;
    count: number;
    price: number;
    image: string;
};

type Props = {
    ingredients: Ingredient[];
};

const BurgerView: React.FC<Props> = ({ ingredients }) => {
    const layers = [];

    layers.push(
        <div key="bread-top" className="bread-top">
            <div className="seeds"></div>
            <div className="seeds2"></div>
        </div>
    );

    ingredients.forEach((ingredient) => {
        for (let i = 0; i < ingredient.count; i++) {
            layers.push(
                <div
                    key={`${ingredient.name}-${i}`}
                    className={ingredient.name.toLowerCase()}
                />
            );
        }
    });

    layers.push(
        <div key="bread-bottom" className="bread-bottom" />
    );

    return <div className="box">{layers}</div>;
};

export default BurgerView;