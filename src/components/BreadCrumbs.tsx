export const BreadCrumbs = () => {
  return (
    <div className="flex items-center gap-1 py-10">
      <p className="breadcrumbs-link">Головна</p>
      <p className="breadcrumbs-link">/</p>
      <p className="breadcrumbs-link">Профіль перевізника</p>
      <p className="breadcrumbs-link">/</p>
      <p className="breadcrumbs-link" style={{ color: 'var(--color-breadcrumbs-text-active)' }}>Stripe</p>
    </div>
  )
}