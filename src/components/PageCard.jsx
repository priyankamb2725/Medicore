export default function PageCard({ title, children }) {
  return <main className="page-wrap"><section className="content-card">
    {title && <h2>{title}</h2>}{children}
  </section></main>
}
