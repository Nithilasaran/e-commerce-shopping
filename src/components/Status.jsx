export function Loader() {
  return <p className="status" role="status">Loading products…</p>
}

export function ErrorMessage({ onRetry }) {
  return (
    <div className="status" role="alert">
      <p>We couldn’t load this. Check your connection and try again.</p>
      <button className="button" onClick={onRetry}>Try again</button>
    </div>
  )
}
