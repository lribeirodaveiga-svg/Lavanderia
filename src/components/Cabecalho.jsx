function Cabecalho({ usuarioEmail, sair }) {
    return (
        <header className="cabecalho-lavanderia">
            <h1>Lavanderia Água Limpa</h1>
            <div className="usuario-box">
                <span>{usuarioEmail}</span>
                <button onClick={sair}>Sair</button>
            </div>
        </header>
    )
}

export default Cabecalho