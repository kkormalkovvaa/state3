import { useState } from "react"

function ProductsCart() {
    const [cart, setCart] = useState([
        { id: 1, title: "Футболка", count: 1 },
        { id: 2, title: "Кепка", count: 2 },
    ])

    const increment = (id) => {
        setCart(cart.map(item => item.id === id ? {...item, count: item.count + 1} : item))
    }
    const deleteItem = (id) => {
        setCart(cart.filter(item => item.id !== id))
    }
    const clearCart = () => setCart([])

    

    return (
        <div className="card">
            <h2>Корзина</h2>
            {cart.length === 0 ? (
                <p>Корзина пуста</p>
            ) : (
                <>
                    {cart.map(item => (
                        <div key={item.id} className="info">
                            <p>{item.title}</p>
                            <p>(Количество: {item.count})</p>
                            <button onClick={() => increment(item.id)}>+1</button>
                            <button onClick={() => deleteItem(item.id)}>Удалить</button>
                        </div>
                    ))}
                    <button onClick={clearCart}>Очистить корзину</button>
                </>
            )}
        </div>
    )
}

export default ProductsCart