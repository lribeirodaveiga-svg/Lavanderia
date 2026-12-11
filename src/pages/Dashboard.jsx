import { useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient'
import CartaoInfo from '../components/CartaoInfo'

function Dashboard() {
    const [qtdClientes, setQtdClientes] = useState(0)
    const [qtdServicos, setQtdServicos] = useState(0)
    const [qtdPedidos, setQtdPedidos] = useState(0)

    useEffect(() => {
        carregarNumeros()
    }, [])

    async function carregarNumeros() {
        const { data: clientes } = await supabase.from('clientes').select('*')
        const { data: servicos } = await supabase.from('tipos_lavagem').select('*')
        const { data: pedidos } = await supabase.from('pedidos').select('*')

        if (clientes) setQtdClientes(clientes.length)
        if (servicos) setQtdServicos(servicos.length)
        if (pedidos) setQtdPedidos(pedidos.length)
    }

    return (
        <div>
            <h2>Dashboard</h2>
            <p>Resumo geral da lavanderia hoje</p>

            <div className="grade-cartoes">
                <CartaoInfo titulo="Clientes Cadastrados" numero={qtdClientes} />
                <CartaoInfo titulo="Tipos de Lavagem" numero={qtdServicos} />
                <CartaoInfo titulo="Pedidos Registrados" numero={qtdPedidos} />
            </div>
        </div>
    )
}

export default Dashboard