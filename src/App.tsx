// Importamos o "estado"
import { useState } from 'react'
//1.Importação (opcional para CSS)
import './App.css'

// 2.A Função do componente (Sempre começa com Letra maiúscula))
function App() {
  // O ESTADO (A memória do componente)
  const [exibirAlerta, setExibirAlerta] = useState(false); //Começa escondido
// Lógica (onde cria as variáveis e funções Java/JS)
  const saudacao = "Alanis seja Bem-vinda!";
// O Retorno (O que vai aparecer na tela - HTML/JSX)
  return (
    <div className="container">
      <h1> Olá! </h1>
      <h1 className="texto-gigante">{saudacao}</h1>
      
      {/* Botão que ativa a fumaça */}
      <button onClick={() => setExibirAlerta(true)}>
        Alanis clique aqui sua Zéza!
      </button>

      {/* A lógica do visual (se for TRUE, mostra a fumaça) */}
      {exibirAlerta && (

       
      <div className="overlay" onClick={() => setExibirAlerta(false)}>
        
        { /* Camada 2: A caixa (O Alerta) */}
        { /* O stopPropagation impede que o clique atravesse e feche a fumaça */}
        <div 
          className="alerta-customizado clicavel" 
          onClick={/*{(e) => e.stopPropagation()}*/() => setExibirAlerta(false)} 
          >
        
          <p 
          className="texto-gigante clicavel"
          /*onClick={() => setExibirAlerta(false)}*/
          >
            A ZÉZA CLICOU AQUIIIIIII... QUE LEGAL!
          </p>

          <p
          className='clicavel' 
          /*onClick={() => setExibirAlerta(false)}*/
          /*style={{ color: 'white' }}*/
          >
          Clique no texto ou na parte escura para fechar
          </p>

        </div>
      </div>
      )}
    </div>
  )
}
//Exportação (para o main.jsx conseguir usar este componente)
export default App;

