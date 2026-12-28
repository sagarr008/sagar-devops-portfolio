// Shared section wrapper so every block has the same spacing and anchor id.
export default function Section({ id, title, note, children }) {
  return (<section id={id} className="section wrap">
    <header><h2>{title}</h2>{note && <p>{note}</p>}</header>{children}
  </section>)
}
