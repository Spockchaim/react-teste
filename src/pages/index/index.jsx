import './style.css'
import '../acervo/livros.tsx'
import Livros from '../acervo/livros.tsx'

function Home() {


  return (
    
    <>   
    <div className='container'>
      <h1>Bem Vindo ao meu acervo:</h1>
      <br  />
    </div>

    <div>
      <h2>Livros:</h2>
      <br />
      {Livros()}
    </div>
  
    </>
  )
}

export default Home
