import { ALL_DISCIPLINES } from './scheduleUtils'

interface DisciplineFilterProps {
  options: readonly string[]
  value: string
  onChange: (discipline: string) => void
}

/** PRG-03 / PRG-06: filtro por disciplina con etiqueta accesible. */
export function DisciplineFilter({ options, value, onChange }: DisciplineFilterProps) {
  return (
    <label className="schedule-filter">
      <span className="schedule-filter__label">Disciplina</span>
      <select
        className="schedule-filter__select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value={ALL_DISCIPLINES}>{ALL_DISCIPLINES}</option>
        {options.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>
    </label>
  )
}
