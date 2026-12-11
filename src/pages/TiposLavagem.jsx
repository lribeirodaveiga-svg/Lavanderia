import { useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient'
import CampoForm from '../components/CampoForm'

function TiposLavagem() {
    const [servicos, setServicos] = useState([])
    const [servico, setServico] = useState('')
    const [preco, setPreco] = useState('')
    const [prazo, setPrazo] = useState('')

    useEffect(() => {
        listarServicos()
    }, [])

    async function listarServicos() {
        const { data } = await supabase.from('tipos_lavagem').select('*').order('id')
        if (data) setServicos(data)
    }

    async function adicionarServico(e) {
        e.preventDefault()

        const { error } = await supabase.from('tipos_lavagem').insert([
            { servico: servico, preco: Number(preco), prazo: prazo }
        ])

        if (error) {
            alert('Erro ao salvar serviço: ' + error.message)
        } else {
            setServico('')
            setPreco('')
            setPrazo('')
            listarServicos()
        }
    }

    return (
        <div>
            <h2>Tipos de Lavagem</h2>

            <form className="form-bloco" onSubmit={adicionarServico}>
                <CampoForm
                    label="Nome do Serviço"
                    placeholder="Ex: Lavagem a Seco"
                    value={servico}
                    onChange={(e) => setServico(e.target.value)}
                />
                <CampoForm
                    label="Preço (R$)"
                    type="number"
                    placeholder="Ex: 40.00"
                    value={preco}
                    onChange={(e) => setPreco(e.target.value)}
                />
                <CampoForm
                    label="Prazo de Entrega"
                    placeholder="Ex: 24 horas"
                    value={prazo}
                    onChange={(e) => setPrazo(e.target.value)}
                />
                <button type="submit" className="btn-azul">
                    Salvar Serviço
                </button>
            </form>

            <table className="tabela-lavanderia">
                <thead>
                    <tr>
                        <th>Serviço</th>
                        <th>Preço</th>
                        <th>Prazo</th>
                    </tr>
                </thead>
                <tbody>
                    {servicos.map((item) => (
                        <tr key={item.id}>
                            <td>{item.servico}</td>
                            <td>R$ {Number(item.preco).toFixed(2)}</td>
                            <td>{item.prazo}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TiposLavagem