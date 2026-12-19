import { useGetPokemon } from '../shared/api/generated/pokéAPI'

export function PokemonCard({ idOrName }: { idOrName: string }) {
  const { data, isPending, refetch } = useGetPokemon(idOrName)
  const pokemon = data?.status === 200 ? data.data : undefined
  const sprite = pokemon?.sprites.front_default
  const image = sprite ?? pokemon?.sprites.other?.['official-artwork']?.front_default

  return (
    <article className="h-full rounded-3xl border-2 bg-[#fffdf3] p-3.5 shadow-[0.4rem_0.4rem_#333a31]">
      <div className="grid aspect-square place-items-center rounded-[0.875rem] border bg-[image:radial-gradient(circle,#fff4bc_0_49%,transparent_49.5%),repeating-linear-gradient(135deg,#edc952_0_8px,#f3d567_8px_16px)] text-center">
        {image ? (
          <img src={image} alt={pokemon?.name} className={sprite ? 'w-9/10 [image-rendering:pixelated]' : 'w-9/10'} />
        ) : (
          <p role="status">{isPending ? 'Загрузка…' : pokemon ? 'Нет изображения' : 'Не удалось загрузить покемона'}</p>
        )}
      </div>
      <h2 className="mx-2 mt-4 mb-2 text-[2rem] leading-[1.1] font-extrabold tracking-tighter wrap-anywhere capitalize">
        {pokemon?.name ?? idOrName}
      </h2>
      {!isPending && !pokemon && (
        <button type="button" className="cursor-pointer p-3 underline" onClick={() => refetch()}>Повторить запрос</button>
      )}
    </article>
  )
}
