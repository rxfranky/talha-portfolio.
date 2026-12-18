import { useState, useEffect } from "react"

export function useIsMobile(query: string) {
    const [matches, setMatches] = useState<boolean>(() => window.matchMedia(query).matches)

    useEffect(() => {
        const mediaQueryList = window.matchMedia(query)
        const handler = (e: any) => { setMatches(e.matches) }
        mediaQueryList.addEventListener('change', handler)

        return () => mediaQueryList.removeEventListener('change', handler)
    }, [query])
    return matches;
}