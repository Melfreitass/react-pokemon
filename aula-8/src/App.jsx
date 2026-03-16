import Card from './components/Card'

function App () {
    const pokemons = [
      {
        id: 1,
        nome: "Pikachu",
        tipo:"Elétrico",
         imagem:"pikachu.jpg"
      },
      {
        id: 2,
        nome: "Bulbasauro",
        tipo:"Planta",
         imagem:"bulbasauro.jpg"
      },
      {
        id: 3,
        nome: "Mew",
        tipo:"Psiquico",
         imagem:"mew.jpg"
      }
    ]

  return (
    <>
      {pokemons.map((pokemon) =>
        <Card
          key={pokemon.id}
          nome={pokemon.nome}
          tipo={pokemon.tipo}
          imagem={pokemon.imagem}
          />
      )}
    </>
  )
}

export default App