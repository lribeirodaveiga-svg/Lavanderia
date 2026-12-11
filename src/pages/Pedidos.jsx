import { useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient'
import CampoForm from '../components/CampoForm'

function Pedidos() {
    const [pedidos, setPedidos] = useState([])
    const [clienteNome, setClienteNome] = useState('')
    const [servicoNome, setServicoNome] = useState('')
    const [quantidade, setQuantidade] = useState('')
    const [status, setStatus] = useState('Recebido')

    useEffect(() => {
        listarPedidos()
    }, [])

    async function listarPedidos() {
        const { data } = await supabase.from('pedidos').select('*').order('id')
        if (data) setPedidos(data)
    }

    async function registrarPedido(e) {
        e.preventDefault()

        const { error } = await supabase.from('pedidos').insert([
            {
                cliente_nome: clienteNome,
                servico_nome: servicoNome,
                quantidade: Number(quantidade),
                status: status
            }
        ])

        if (error) {
            alert('Erro ao salvar pedido: ' + error.message)
        } else {
            setClienteNome('')
            setServicoNome('')
            setQuantidade('')
            setStatus('Recebido')
            listarPedidos()
        }
    }

    async function concluirPedido(id) {
        await supabase
            .from('pedidos')
            .update({ status: 'Pronto para retirada' })
            .eq('id', id)
        listarPedidos()
    }

    return (
        <div>
            <h2>Pedidos da Lavanderia</h2>

            <form className="form-bloco" onSubmit={registrarPedido}>
                <CampoForm
                    label="Nome do Cliente"
                    placeholder="Quem deixou as roupas"
                    value={clienteNome}
                    onChange={(e) => setClienteNome(e.target.value)}
                />
                <CampoForm
                    label="Tipo de Lavagem"
                    placeholder="Ex: Edredom Casal"
                    value={servicoNome}
                    onChange={(e) => setServicoNome(e.target.value)}
                />
                <CampoForm
                    label="Quantidade de Peças / Cestos"
                    type="number"
                    placeholder="Ex: 2"
                    value={quantidade}
                    onChange={(e) => setQuantidade(e.target.value)}
                />
                <div className="campo-item">
                    <label>Situação</label>
                    <select value={status} onChange={(e) => setStatus(e.target.value)}>
                        <option value="Recebido">Recebido</option>
                        <option value="Lavando">Lavando</option>
                        <option value="Pronto para retirada">Pronto para retirada</option>
                    </select>
                </div>
                <button type="submit" className="btn-azul">
                    Lançar Pedido
                </button>
            </form>

            <table className="tabela-lavanderia">
                <thead>
                    <tr>
                        <th>Cliente</th>
                        <th>Serviço</th>
                        <th>Qtd</th>
                        <th>Status</th>
                        <th>Ação</th>
                    </tr>
                </thead>
                <tbody>
                    {pedidos.map((pedido) => (
                        <tr key={pedido.id}>
                            <td>{pedido.cliente_nome}</td>
                            <td>{pedido.servico_nome}</td>
                            <td>{pedido.quantidade}</td>
                            <td>{pedido.status}</td>
                            <td>
                                <button
                                    className="btn-pronto"
                                    onClick={() => concluirPedido(pedido.id)}
                                >
                                    Marcar Pronto
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Pedidos