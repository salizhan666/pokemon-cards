import { PokemonList } from '../features'

export const App = () => {

  return (
    <main className="min-h-svh bg-[#eae8df] p-6 font-sans text-[#242a22]">
      <div className="mx-auto max-w-6xl">
        <PokemonList />
      </div>
    </main>
  )
}

