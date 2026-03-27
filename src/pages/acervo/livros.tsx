
export default function Livros(){
    const lista_livros = [{
        Titulo: 'Dor Amarga',
        Autor: 'José Herculano',
        Ano: 1865
    },
    {
        Titulo: 'Ontem Será',
        Autor: 'Procópio',
        Ano: 1876
    }
]
    return (
        <>
        {lista_livros.map((livro)=>(
            <div>
                <p>{livro.Titulo}</p>
                <p>{livro.Autor}</p>
                <p>{livro.Ano}</p>
            </div>
        ))}
        </>
    )
}

