
'use client'

import {
  ProgressProvider,
  useRouter as useBProgressRouter,
} from '@bprogress/next/app'
import { useCallback, useEffect, useRef } from 'react'
import { useProgress } from '@bprogress/next'

const PROGRESS_DELAY = 200
const MAX_PROGRESS_DURATION = 30_000

function NavigationProgressWatchdog() {
  const { start, stop } = useProgress()
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const clearTimeoutIfSet = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
    }

    const observer = new MutationObserver(() => {
      if (document.documentElement.classList.contains('bprogress-busy')) {
        if (!timeoutRef.current) {
          timeoutRef.current = setTimeout(() => {
            timeoutRef.current = null
            stop(0, 0)
          }, MAX_PROGRESS_DURATION)
        }
      } else {
        clearTimeoutIfSet()
      }
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    const handlePopState = () => start(0, PROGRESS_DELAY)
    window.addEventListener('popstate', handlePopState)

    return () => {
      observer.disconnect()
      window.removeEventListener('popstate', handlePopState)
      clearTimeoutIfSet()
    }
  }, [start, stop])

  return null
}

export function useProgressRouter() {
  return useBProgressRouter({ delay: PROGRESS_DELAY })
}

export default function NavigationProgress({
  children,
}: {
  children: React.ReactNode
}) {
  const targetPreprocessor = useCallback((targetUrl: URL) => {
    const currentUrl = new URL(window.location.href)

    if (targetUrl.origin !== currentUrl.origin) {
      return currentUrl
    }

    if (
      targetUrl.pathname === currentUrl.pathname &&
      targetUrl.search === currentUrl.search
    ) {
      targetUrl.hash = currentUrl.hash
    }

    return targetUrl
  }, [])

  return (
   <ProgressProvider
  color="var(--bprogress-color)"
  height="3px"
  delay={PROGRESS_DELAY}
  options={{
    showSpinner: false,
    trickle: true,
    trickleSpeed: 800,
  }}
  targetPreprocessor={targetPreprocessor}
>
  <NavigationProgressWatchdog />
  {children}
</ProgressProvider>
  )
}
