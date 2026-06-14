import { useEffect, useState } from 'react'

/** Live local clock for a given IANA timezone. */
export default function LiveTime({ timezone = 'Asia/Kolkata' }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: timezone,
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [timezone])

  return <span className="mono">{time}</span>
}
