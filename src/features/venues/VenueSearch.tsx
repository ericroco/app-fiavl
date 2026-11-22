interface VenueSearchProps {
  value: string
  onChange: (value: string) => void
}

/** LUG-02: caja de búsqueda de lugares por nombre. */
export function VenueSearch({ value, onChange }: VenueSearchProps) {
  return (
    <div className="venues-search" role="search">
      <label className="venues-search__label" htmlFor="venues-search-input">
        Buscar lugar
      </label>
      <input
        id="venues-search-input"
        className="venues-search__input"
        type="search"
        placeholder="Ej.: Teatro Bolívar"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
