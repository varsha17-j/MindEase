import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Settings } from 'lucide-react'
import Logo from './Logo'
import Button from './Button'

export default function Navbar({ authenticated = false }) {
  const [open, setOpen] = useState(false)

  const links = authenticated
    ? [
        ['Dashboard', '/dashboard'],
        ['Check-In', '/assessment'],
        ['Journal', '/journal'],
        ['Insights', '/results'],
        ['Chat', '/chat'],
      ]
    : [
        ['Home', '/'],
        ['About', '#about'],
        ['How It Works', '#how'],
      ]

  const item =
    'text-sm text-muted hover:text-ink transition-colors'

  return (
    <header className="relative z-30 border-b border-line/70 bg-canvas/90">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link to="/" aria-label="MindEase home">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">

          {links.map(([label, to]) =>
            to.startsWith('#') ? (
              <a
                key={label}
                className={item}
                href={to}
              >
                {label}
              </a>
            ) : (
              <NavLink
                key={label}
                className={item}
                to={to}
              >
                {label}
              </NavLink>
            )
          )}

          {/* Settings */}
          {authenticated && (
            <NavLink
              to="/settings"
              className={`${item} flex items-center gap-1.5`}
            >
              <Settings size={16} />
              Settings
            </NavLink>
          )}

          {/* Get Started */}
          {!authenticated && (
            <Link to="/signup">
              <Button className="min-h-9 rounded-lg px-4">
                Get Started
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile Button */}
        <button
          className="grid h-10 w-10 place-items-center rounded-lg md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="absolute w-full border-b border-line bg-white px-5 py-4 shadow-soft md:hidden">

          <div className="flex flex-col gap-4">

            {links.map(([label, to]) =>
              to.startsWith('#') ? (
                <a
                  key={label}
                  href={to}
                  onClick={() => setOpen(false)}
                  className={item}
                >
                  {label}
                </a>
              ) : (
                <Link
                  key={label}
                  to={to}
                  onClick={() => setOpen(false)}
                  className={item}
                >
                  {label}
                </Link>
              )
            )}

            {/* Mobile Settings */}
            {authenticated && (
              <Link
                to="/settings"
                onClick={() => setOpen(false)}
                className={`${item} flex items-center gap-2`}
              >
                <Settings size={16} />
                Settings
              </Link>
            )}

            {!authenticated && (
              <Link
                to="/signup"
                onClick={() => setOpen(false)}
              >
                <Button className="w-full">
                  Get Started
                </Button>
              </Link>
            )}

          </div>
        </div>
      )}
    </header>
  )
}