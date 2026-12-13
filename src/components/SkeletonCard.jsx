export default function SkeletonCard() {
  return (
    <div className="skeleton-wrap" aria-hidden="true">
      <div className="skeleton-line lg" />
      <div className="skeleton-line md" />
      <div className="skeleton-box" />
      <div className="skeleton-box sm" />
    </div>
  )
}
