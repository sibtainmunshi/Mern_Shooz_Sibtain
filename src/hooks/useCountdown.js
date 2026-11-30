import { useEffect, useState } from "react"

function getTimeLeft(endTime) {
  const diff = Math.max(0, new Date(endTime).getTime() - Date.now())
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isOver: diff === 0,
  }
}

// Live countdown to `endTime`. Updates every second.
function useCountdown(endTime) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(endTime))

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft(endTime)), 1000)

    // Cleanup: stop the timer when the component unmounts, otherwise it keeps running forever
    return () => clearInterval(timer)
  }, [endTime])

  return timeLeft
}

export default useCountdown
