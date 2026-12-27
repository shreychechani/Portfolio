import Lamp from './Lamp'

const NAV = [
  ['About', '#about'],
  ['Services', '#services'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
]

export default function Header() {
  return (
    <div className="band header-band">
    <header className="header wrap" id="top">
      <a className="header-name" href="#top">Shrey Chechani</a>
      <nav className="header-nav" aria-label="Sections">
        {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <Lamp />
    </header>
    </div>
  )
}
