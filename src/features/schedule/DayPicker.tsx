import { useEffect, useRef } from 'react'
import { formatDay, formatShortDay } from '../../shared/selectors'

interface DayPickerProps {
  days: readonly string[]
  selected: string
  onSelect: (day: string) => void
}

/** PRG-01 / PRG-06: botones de día operables con teclado; el elegido lleva aria-pressed. */
export function DayPicker({ days, selected, onSelect }: DayPickerProps) {
  const selectedRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    selectedRef.current?.scrollIntoView?.({ block: 'nearest', inline: 'center' })
  }, [selected])

  return (
    <div className="schedule-days" role="group" aria-label="Día del festival">
      {days.map((day) => (
        <button
          key={day}
          ref={day === selected ? selectedRef : undefined}
          type="button"
          className="schedule-days__button"
          aria-pressed={day === selected}
          aria-label={formatDay(day)}
          onClick={() => onSelect(day)}
        >
          {formatShortDay(day)}
        </button>
      ))}
    </div>
  )
}
