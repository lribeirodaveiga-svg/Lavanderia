import { useState } from 'react'
import { supabase } from '../services/supabaseClient'
import CampoForm from '../components/CampoForm'

function Login({ onLoginSucesso }) {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    async function entrar(e) {
        e.preventDefault()

        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: senha
        })

        if (error) {
            alert('E-mail ou senha incorretos!')
        } else {
            onLoginSucesso(data.user)
        }
    }

    return (
        <div className="tela-login">
            <form className="caixa-login" onSubmit={entrar}>
                <h2>Lavanderia Água Limpa</h2>
                <p>Entre com seu acesso de atendente</p>

                <CampoForm
                    label="E-mail"
                    type="email"
                    placeholder="atendente@lavanderia.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <CampoForm
                    label="Senha"
                    type="password"
                    placeholder="Digite sua senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />

                <button type="submit" className="btn-azul">
                    Entrar
                </button>
            </form>
        </div>
    )
}

export default Login