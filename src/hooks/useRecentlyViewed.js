import { useEffect, useState } from "react"

const STORAGE_KEY = "shooz-recently-viewed"
const MAX_ITEMS = 8

// Read the saved list safely: localStorage can be blocked or contain bad data
function readIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

// Remembers which products the visitor opened (in localStorage, so it survives a reload).
// Returns the ids viewed BEFORE the current one, newest first.
function useRecentlyViewed(currentId) {
  // Snapshot of the saved list, taken when we arrive on a product
  const [snapshot, setSnapshot] = useState(() => ({ id: currentId, ids: readIds() }))

  // Visitor moved to another product while this page stayed on screen: take a fresh snapshot.
  // Updating state during render like this is the React-recommended way to "reset on prop change".
  if (snapshot.id !== currentId) {
    setSnapshot({ id: currentId, ids: readIds() })
  }

  // Effect only talks to the outside world (localStorage); it never sets React state
  useEffect(() => {
    if (!currentId) return
    const updated = [currentId, ...readIds().filter((id) => id !== currentId)].slice(0, MAX_ITEMS)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // storage full or blocked: the feature simply does nothing
    }
  }, [currentId])

  return snapshot.ids.filter((id) => id !== currentId)
}

export default useRecentlyViewed
