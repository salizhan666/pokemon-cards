import { useListPokemon } from '../shared/api/generated/pokéAPI'
import { PokemonCard } from './pokemon-card'

export function PokemonList() {
  const { data, isPending, refetch } = useListPokemon()

  if (isPending) return <p role="status">Загрузка покемонов…</p>
  if (data?.status !== 200) {
    return (
      <div>
        <p role="alert">Не удалось загрузить список покемонов.</p>
        <button type="button" className="cursor-pointer py-3 underline" onClick={() => refetch()}>
          Повторить запрос
        </button>
      </div>
    )
  }

  if (!data.data.results.length) return <p>Покемонов пока нет.</p>

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-6">
      {data.data.results.map(({ name, url }) => (
        <li key={url}>
          <PokemonCard idOrName={name} />
        </li>
      ))}
    </ul>
  )
}
