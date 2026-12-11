import { useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient'
import CampoForm from '../components/CampoForm'

function Clientes() {
    const [clientes, setClientes] = useState([])
    const [nome, setNome] = useState('')
    const [telefone, setTelefone] = useState('')
    const [endereco, setEndereco] = useState('')

    useEffect(() => {
        listarClientes()
    }, [])

    async function listarClientes() {
        const { data } = await supabase.from('clientes').select('*').order('id')
        if (data) setClientes(data)
    }

    async function salvarCliente(e) {
        e.preventDefault()

        const { error } = await supabase.from('clientes').insert([
            { nome: nome, telefone: telefone, endereco: endereco }
        ])

        if (error) {
            alert('Erro ao cadastrar cliente: ' + error.message)
        } else {
            setNome('')
            setTelefone('')
            setEndereco('')
            listarClientes()
        }
    }

    async function removerCliente(id) {
        await supabase.from('clientes').delete().eq('id', id)
        listarClientes()
    }

    return (
        <div>
            <h2>Clientes</h2>

            <form className="form-bloco" onSubmit={salvarCliente}>
                <CampoForm
                    label="Nome Completo"
                    placeholder="Digite o nome do cliente"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />
                <CampoForm
                    label="Telefone"
                    placeholder="(24) 99999-0000"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                />
                <CampoForm
                    label="Endereço"
                    placeholder="Rua, número e bairro"
                    value={endereco}
                    onChange={(e) => setEndereco(e.target.value)}
                />
                <button type="submit" className="btn-azul">
                    Cadastrar Cliente
                </button>
            </form>

            <table className="tabela-lavanderia">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Telefone</th>
                        <th>Endereço</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {clientes.map((cliente) => (
                        <tr key={cliente.id}>
                            <td>{cliente.nome}</td>
                            <td>{cliente.telefone}</td>
                            <td>{cliente.endereco}</td>
                            <td>
                                <button
                                    className="btn-excluir"
                                    onClick={() => removerCliente(cliente.id)}
                                >
                                    Excluir
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Clientes