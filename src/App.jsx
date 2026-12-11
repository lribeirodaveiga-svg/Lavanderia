import { useEffect, useState } from 'react'
import { supabase } from './services/supabaseClient'
import './App.css'

import Cabecalho from './components/Cabecalho'
import MenuLateral from './components/MenuLateral'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import TiposLavagem from './pages/TiposLavagem'
import Clientes from './pages/Clientes'
import Pedidos from './pages/Pedidos'

function App() {
  const [usuario, setUsuario] = useState(null)
  const [tela, setTela] = useState('dashboard')

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUsuario(data.session?.user ?? null)
    })
  }, [])

  async function deslogar() {
    await supabase.auth.signOut()
    setUsuario(null)
    setTela('dashboard')
  }

  if (!usuario) {
    return <Login onLoginSucesso={(user) => setUsuario(user)} />
  }

  return (
    <div>
      <Cabecalho usuarioEmail={usuario.email} sair={deslogar} />

      <div className="layout-principal">
        <MenuLateral telaAtual={tela} setTelaAtual={setTela} />

        <main className="conteudo-principal">
          {tela === 'dashboard' && <Dashboard />}
          {tela === 'servicos' && <TiposLavagem />}
          {tela === 'clientes' && <Clientes />}
          {tela === 'pedidos' && <Pedidos />}
        </main>
      </div>
    </div>
  )
}

export default App