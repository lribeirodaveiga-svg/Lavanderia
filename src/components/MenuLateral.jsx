function MenuLateral({ telaAtual, setTelaAtual }) {
    return (
        <aside className="menu-lavanderia">
            <h3>Menu</h3>
            <button
                className={telaAtual === 'dashboard' ? 'ativo' : ''}
                onClick={() => setTelaAtual('dashboard')}
            >
                Dashboard
            </button>
            <button
                className={telaAtual === 'servicos' ? 'ativo' : ''}
                onClick={() => setTelaAtual('servicos')}
            >
                Tipos de Lavagem
            </button>
            <button
                className={telaAtual === 'clientes' ? 'ativo' : ''}
                onClick={() => setTelaAtual('clientes')}
            >
                Clientes
            </button>
            <button
                className={telaAtual === 'pedidos' ? 'ativo' : ''}
                onClick={() => setTelaAtual('pedidos')}
            >
                Pedidos
            </button>
        </aside>
    )
}

export default MenuLateral