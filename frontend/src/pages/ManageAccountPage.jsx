import { useState } from 'react'
import { ArrowLeft, User, Mail, Save } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ManageAccountPage() {
  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem('mindease-user')) || {}
    } catch {
      return {}
    }
  }

  const [user, setUser] = useState(getUser)
  const [name, setName] = useState(user.name || '')
  const [email, setEmail] = useState(user.email || '')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    const updatedUser = {
      ...user,
      name,
      email
    }

    localStorage.setItem(
      'mindease-user',
      JSON.stringify(updatedUser)
    )

    setUser(updatedUser)
    setSaved(true)

    setTimeout(() => {
      setSaved(false)
    }, 2500)
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-12 lg:px-8">

      {/* Back */}
      <Link
        to="/settings"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
      >
        <ArrowLeft size={16} />
        Back to Settings
      </Link>

      {/* Heading */}
      <div className="mt-8">
        <p className="text-sm font-medium text-[#668a77]">
          Account
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Manage Account
        </h1>

        <p className="mt-3 text-muted">
          Update your personal account information.
        </p>
      </div>

      {/* Account form */}
      <section className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">

        {/* Profile icon */}
        <div className="flex items-center gap-4 border-b border-line pb-6">

          <div className="grid h-14 w-14 place-items-center rounded-full bg-mint">
            <User size={24} />
          </div>

          <div>
            <h2 className="font-semibold">
              Personal Information
            </h2>

            <p className="mt-1 text-sm text-muted">
              Keep your account details up to date.
            </p>
          </div>

        </div>

        {/* Name */}
        <div className="mt-7">
          <label className="text-sm font-medium">
            Name
          </label>

          <div className="relative mt-2">
            <User
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter your name"
              className="h-11 w-full rounded-xl border border-line bg-canvas pl-10 pr-3 text-sm outline-none transition focus:border-[#88b39e]"
            />
          </div>
        </div>

        {/* Email */}
        <div className="mt-5">
          <label className="text-sm font-medium">
            Email
          </label>

          <div className="relative mt-2">
            <Mail
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="h-11 w-full rounded-xl border border-line bg-canvas pl-10 pr-3 text-sm outline-none transition focus:border-[#88b39e]"
            />
          </div>
        </div>

        {/* Save */}
        <div className="mt-7 flex items-center gap-4">

          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
          >
            <Save size={17} />
            Save Changes
          </button>

          {saved && (
            <span className="text-sm text-[#668a77]">
              Changes saved successfully.
            </span>
          )}

        </div>

      </section>

    </main>
  )
}