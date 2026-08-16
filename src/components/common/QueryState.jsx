export default function QueryState({ isLoading, isError, children }) {
  if (isLoading) {
    return <p className="py-10 text-sm text-ink-faint">Loading…</p>
  }
  if (isError) {
    return <p className="py-10 text-sm text-red-400">Something went wrong loading this content.</p>
  }
  return children
}
