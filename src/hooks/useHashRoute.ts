import { useEffect, useState } from "react"

export type Route =
  | { name: "home" }
  | { name: "film"; slug: string }

function parseHash(): Route {
  const raw = window.location.hash.replace(/^#/, "")
  // Expected: /film/:slug
  const match = raw.match(/^\/film\/([^/]+)\/?$/)
  if (match) {
    return { name: "film", slug: decodeURIComponent(match[1]) }
  }
  return { name: "home" }
}

/**
 * Minimal client-side hash router so detail pages work without server config.
 * Routes:
 *   #/              -> home
 *   #/film/:slug    -> film detail
 */
export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash())

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash())
      // Jump to top whenever the route changes.
      window.scrollTo({ top: 0, behavior: "auto" })
    }
    window.addEventListener("hashchange", onChange)
    return () => window.removeEventListener("hashchange", onChange)
  }, [])

  return route
}

export function filmHref(slug: string): string {
  return `#/film/${slug}`
}
