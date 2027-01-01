export function createVisibilityObserver(callback: IntersectionObserverCallback): IntersectionObserver | null {
  try {
    return typeof IntersectionObserver === 'function' ? new IntersectionObserver(callback) : null
  } catch {
    return null
  }
}
