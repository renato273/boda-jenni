const links = [
  ['#inicio', 'INICIO'],
  ['#historia', 'NUESTRA HISTORIA'],
  ['#dia', 'NUESTRO DÍA'],
  ['#dress', 'VESTIMENTA'],
  ['#confirmacion', 'CONFIRMACIÓN'],
  ['#regalo', 'REGALO'],
]

export default function NavBar() {
  return (
    <nav aria-label="Navegación de la invitación">
      {links.map(([href, label]) => (
        <a key={href} href={href}>
          {label}
        </a>
      ))}
    </nav>
  )
}
