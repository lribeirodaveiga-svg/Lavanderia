function CartaoInfo({ titulo, numero }) {
    return (
        <div className="cartao-info">
            <p>{titulo}</p>
            <h3>{numero}</h3>
        </div>
    )
}

export default CartaoInfo