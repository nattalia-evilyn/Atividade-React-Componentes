import './App.css';
import BotaoPersonalizado from './components/BotaoPersonalizado';
import CardProduto from './components/CardProduto';
import StatusUsuario from './components/StatusUsuario';
import ListaHabilidades from './components/ListaHabilidades';
import DetalheContato from './components/DetalheContato';

function App() {
  return (
    <main className="container">
      <h1>Atividade: Componentes Dinâmicos e Interfaces</h1>
      
      <section>
        <h2>1. Botões Reutilizáveis</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          {/* O mesmo componente comportando-se de forma diferente via props */}
          <BotaoPersonalizado texto="Salvar" cor="verde" />
          <BotaoPersonalizado texto="Excluir" cor="vermelho" />
          <BotaoPersonalizado texto="Editar" />
        </div>
      </section>

      <section>
        <h2>2. Card de Produto (String + Number)</h2>
        <CardProduto 
          nome="Teclado Mecânico" 
          descricao="Teclado RGB com switches azuis." 
          preco={250.99} 
        />
      </section>

      <section>
        <h2>3. Renderização Condicional (Boolean)</h2>
        <StatusUsuario nomeUsuario="Nattalia" online={true} />
        <StatusUsuario nomeUsuario="Visitante" online={false} />
      </section>

      <section>
        <h2>4. Lista (Array)</h2>
        <ListaHabilidades 
          titulo="Minhas Tecnologias" 
          habilidades={['React', 'TypeScript', 'HTML', 'CSS']} 
        />
      </section>

      <section>
        <h2>5. Passando Objetos</h2>
        <DetalheContato 
          email="contato@exemplo.com" 
          endereco={{ cidade: 'Recife', estado: 'PE' }} 
        />
      </section>
    </main>
  )
}

export default App;