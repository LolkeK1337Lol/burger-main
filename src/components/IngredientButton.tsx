import React from 'react';

type Ingredient = {
    name: string;
    count: number;
    price: number;
    image: string;
};

type Props = {
    ingredient: Ingredient;
    onAdd: () => void;
    onRemove: () => void;
    onClear: () => void;
};

const IngredientButton: React.FC<Props> = ({ ingredient, onAdd, onRemove, onClear }) => {
    return (
        <div style={styles.card}>
            <img
                src={ingredient.image}
                alt={ingredient.name}
                style={styles.image}
            />
            <div style={styles.content}>
                <h3 style={styles.title}>{ingredient.name}</h3>
                <p style={styles.text}>Цена: {ingredient.price} сом</p>
                <p style={styles.text}>Кол-во: {ingredient.count}</p>
                <div style={styles.buttons}>
                    <button onClick={onAdd} style={styles.btnAdd}>+</button>
                    <button onClick={onRemove} style={styles.btnRemove}>−</button>
                    <button onClick={onClear} style={styles.btnClear}>🗑</button>
                </div>
            </div>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    card: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: '10px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        padding: '15px',
        marginBottom: '15px',
        maxWidth: '450px',
        width: '100%',
    },
    image: {
        width: '80px',
        height: '80px',
        objectFit: 'cover',
        borderRadius: '8px',
        marginRight: '20px',
    },
    content: {
        flex: 1,
    },
    title: {
        margin: '0 0 8px',
    },
    text: {
        margin: '4px 0',
    },
    buttons: {
        marginTop: '10px',
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap',
    },
    btnAdd: {
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        padding: '6px 12px',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    btnRemove: {
        backgroundColor: '#f44336',
        color: 'white',
        border: 'none',
        padding: '6px 12px',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    btnClear: {
        backgroundColor: '#888',
        color: 'white',
        border: 'none',
        padding: '6px 12px',
        borderRadius: '4px',
        cursor: 'pointer',
    },
};

export default IngredientButton;