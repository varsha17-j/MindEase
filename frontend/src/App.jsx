import { useEffect, useState } from 'react'
import {
  Navigate,
  Route,
  Routes,
  useNavigate
} from 'react-router-dom'

import {
  Heart,
  BookOpen,
  Sparkles,
  Wind,
  Music,
  Flower2,
  User
} from 'lucide-react'

import Navbar from './components/Navbar'
import SplashScreen from './components/SplashScreen'
import WellnessCard from './components/WellnessCard'
import AuthModal from './components/AuthModal'
import Button from './components/Button'
import AssessmentQuestion from './components/AssessmentQuestion'
import RecommendationCard from './components/RecommendationCard'
import PageTransition from './components/PageTransition'

import ChatPage from './pages/ChatPage'
import MusicPage from './pages/MusicPage'
import GamesPage from './pages/GamesPage'
import BreathingPage from './pages/BreathingPage'
import VideosPage from './pages/VideosPage'
import JokesPage from './pages/JokesPage'
import SettingsPage from './pages/SettingsPage'

import { activities } from './data/activities'
import { questions, answers } from './data/questions'

import {
  authAPI,
  userAPI,
  assessmentAPI,
  journalAPI
} from './api'


/* =========================================================
   GET USER FROM LOCAL STORAGE
   ========================================================= */

const getUser = () => {
  try {
    const stored = localStorage.getItem('mindease-user')

    if (!stored) {
      return null
    }

    return JSON.parse(stored)
  } catch {
    return null
  }
}


/* =========================================================
   LAYOUT
   ========================================================= */

function Layout({
  children,
  authenticated = false,
  onLogout
}) {

  return (
    <>
      <Navbar
        authenticated={authenticated}
        onLogout={onLogout}
      />

      <PageTransition>
        {children}
      </PageTransition>
    </>
  )
}


/* =========================================================
   LANDING PAGE
   ========================================================= */

function Landing({ signedIn }) {

  const [modal, setModal] = useState(null)

  const navigate = useNavigate()


  useEffect(() => {

    if (!signedIn) {

      const id = setTimeout(
        () => setModal('hero'),
        4200
      )

      return () => clearTimeout(id)
    }

  }, [signedIn])


  const choose = path => {

    if (signedIn) {
      navigate(path)
    } else {
      setModal('activity')
    }

  }


  return (
    <Layout authenticated={false}>

      <main>

        <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 text-center sm:pt-24 lg:px-8">

          <p className="mb-4 text-sm font-medium text-[#668a77]">
            A gentle space for you
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Take a moment for yourself.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted">
            Choose something that helps you pause, relax, refresh, or simply feel a little better.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {activities.map(a => (

              <WellnessCard
                key={a.path}
                activity={a}
                onClick={() => choose(a.path)}
              />

            ))}

          </div>

        </section>


        <section
          id="about"
          className="border-y border-line bg-white"
        >

          <div className="mx-auto max-w-4xl px-5 py-16 text-center">

            <p className="text-sm font-medium text-[#668a77]">
              A softer rhythm
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              A small pause can be a meaningful start.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted">
              MindEase is designed for quiet moments of reflection, simple practices, and gentle encouragement — at your own pace.
            </p>

          </div>

        </section>

      </main>


      {modal && (

        <AuthModal
          hero={modal === 'hero'}
          onClose={() => setModal(null)}
        />

      )}

    </Layout>
  )
}


/* =========================================================
   AUTH PAGE
   ========================================================= */

function AuthPage({
  signup,
  onLogin
}) {

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
    privacy: false
  })

  const navigate = useNavigate()


  const submit = async e => {

    e.preventDefault()


    if (signup && form.password !== form.confirm) {

      alert('Passwords do not match.')
      return

    }


    if (form.password.length < 6) {

      alert(
        'Password must be at least 6 characters.'
      )

      return
    }


    const name = signup
      ? (form.name.trim() || 'Friend')
      : ''


    try {

      await onLogin(
        name,
        form.password,
        form.email
      )

      navigate('/dashboard')

    } catch {
      // Error already displayed by login function
    }

  }


  return (

    <Layout>

      <main className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl place-items-center px-5 py-12">

        <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-white shadow-soft md:grid-cols-[.8fr_1fr]">

          <aside className="hidden bg-mint p-10 md:block">

            <p className="text-sm font-medium text-[#668a77]">
              MindEase
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight">
              A place to come back to yourself.
            </h2>

            <p className="mt-5 leading-7 text-muted">
              Your reflections and tiny moments of care, in one gentle space.
            </p>

          </aside>


          <form
            onSubmit={submit}
            className="p-7 sm:p-10"
          >

            <h1 className="text-2xl font-semibold tracking-tight">

              {signup
                ? 'Create your MindEase space.'
                : 'Welcome back.'}

            </h1>


            <p className="mt-2 text-sm text-muted">

              {signup
                ? 'Begin with a few simple details.'
                : 'It’s good to see you again.'}

            </p>


            <div className="mt-7 grid gap-4">

              {signup && (

                <Field
                  label="Full Name"
                  value={form.name}
                  onChange={v =>
                    setForm({
                      ...form,
                      name: v
                    })
                  }
                />

              )}


              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={v =>
                  setForm({
                    ...form,
                    email: v
                  })
                }
              />


              <Field
                label="Password"
                type="password"
                value={form.password}
                onChange={v =>
                  setForm({
                    ...form,
                    password: v
                  })
                }
              />


              {signup && (

                <Field
                  label="Confirm Password"
                  type="password"
                  value={form.confirm}
                  onChange={v =>
                    setForm({
                      ...form,
                      confirm: v
                    })
                  }
                />

              )}


              {signup && (

                <label className="flex items-center gap-2 text-sm text-muted">

                  <input
                    required
                    type="checkbox"
                    checked={form.privacy}
                    onChange={e =>
                      setForm({
                        ...form,
                        privacy: e.target.checked
                      })
                    }
                  />

                  I agree to the Privacy Policy.

                </label>

              )}


              <Button
                type="submit"
                className="mt-1 w-full"
              >

                {signup
                  ? 'Create Account'
                  : 'Log In'}

              </Button>


              {!signup && (

                <Button
                  type="button"
                  variant="secondary"
                  className="w-full"
                  onClick={() =>
                    alert('Google login is not connected yet.')
                  }
                >
                  Continue with Google
                </Button>

              )}

            </div>


            <p className="mt-6 text-center text-sm text-muted">

              {signup
                ? 'Already have an account? '
                : "Don't have an account? "}


              <a
                href={
                  signup
                    ? '/login'
                    : '/signup'
                }
                className="font-medium text-ink underline underline-offset-4"
              >

                {signup
                  ? 'Log in'
                  : 'Sign up'}

              </a>

            </p>

          </form>

        </div>

      </main>

    </Layout>
  )
}


/* =========================================================
   FIELD
   ========================================================= */

function Field({
  label,
  type = 'text',
  value,
  onChange
}) {

  return (

    <label className="grid gap-2 text-sm font-medium text-ink">

      {label}

      <input
        required
        type={type}
        value={value}
        onChange={e =>
          onChange(e.target.value)
        }
        className="h-11 rounded-xl border border-line bg-canvas px-3.5 text-sm font-normal outline-none transition focus:border-[#88b39e]"
      />

    </label>
  )
}


/* =========================================================
   DASHBOARD
   ========================================================= */

function Dashboard({
  name,
  onActivity,
  onLogout
}) {

  return (

    <Layout
      authenticated
      onLogout={onLogout}
    >

      <main className="mx-auto max-w-6xl px-5 py-10 lg:px-8">

        <p className="text-sm font-medium text-[#668a77]">
          Your space
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Good morning, {name}.
        </h1>

        <p className="mt-2 text-muted">
          How are you feeling today?
        </p>


        <section className="mt-9 rounded-2xl border border-line bg-mint p-6 sm:flex sm:items-center sm:justify-between sm:p-8">

          <div>

            <h2 className="text-xl font-semibold">
              Daily Check-In
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              Take a moment to check in with yourself.
            </p>

          </div>


          <a
            href="/assessment"
            className="mt-5 inline-block sm:mt-0"
          >

            <Button>
              Start Check-In
            </Button>

          </a>

        </section>


        <section className="mt-11">

          <div>

            <h2 className="text-xl font-semibold">
              Quick Wellness Activities
            </h2>

            <p className="mt-2 text-sm text-muted">
              Small moments, whenever you need them.
            </p>

          </div>


          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {activities.map(a => (

              <WellnessCard
                key={a.path}
                activity={a}
                compact
                onClick={() =>
                  onActivity(a.path)
                }
              />

            ))}

          </div>

        </section>

      </main>

    </Layout>
  )
}


/* =========================================================
   ASSESSMENT
   ========================================================= */

function Assessment({
  user,
  onLogout
}) {

  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState('')
  const [responses, setResponses] = useState([])
  const [saving, setSaving] = useState(false)

  const navigate = useNavigate()


  const next = async () => {

    if (!selected) {

      alert('Please select an answer before continuing.')
      return

    }


    const updatedResponses = [
      ...responses,
      {
        question: questions[index],
        answer: selected
      }
    ]


    if (index === questions.length - 1) {

      try {

        setSaving(true)

        await assessmentAPI.submit(
          user._id,
          updatedResponses
        )

        navigate('/results')

      } catch (error) {

        console.error('Assessment error:', error)

        alert(
          error.message ||
          'Unable to save your assessment.'
        )

      } finally {

        setSaving(false)

      }

    } else {

      setResponses(updatedResponses)
      setIndex(index + 1)
      setSelected('')

    }

  }


  return (

    <Layout
      authenticated
      onLogout={onLogout}
    >

      <main className="mx-auto max-w-5xl px-5 py-12 sm:py-20">

        <div className="mb-8 text-center">

          <p className="text-sm font-medium text-[#668a77]">
            A few quiet questions
          </p>

          <p className="mt-2 text-sm text-muted">
            There are no right answers — just your experience.
          </p>

        </div>


        <AssessmentQuestion
          question={questions[index]}
          index={index}
          total={questions.length}
          choices={answers}
          selected={selected}
          onSelect={setSelected}
          onBack={() => {

            if (index) {

              setIndex(index - 1)
              setSelected('')

            }

          }}
          onNext={next}
          disabled={saving}
        />

      </main>

    </Layout>
  )
}


/* =========================================================
   RESULTS
   ========================================================= */

function Results({
  onLogout
}) {

  return (

    <Layout
      authenticated
      onLogout={onLogout}
    >

      <main className="mx-auto max-w-3xl px-5 py-16 text-center">

        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mint">

          <Heart size={24} />

        </div>


        <p className="mt-6 text-sm font-medium text-[#668a77]">
          A gentle reflection
        </p>


        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Your wellness check
        </h1>


        <p className="mx-auto mt-5 max-w-xl leading-7 text-muted">
          Your responses suggest that you may be experiencing some emotional stress. This is not a diagnosis — it can simply be a cue to offer yourself more care and support.
        </p>


        <div className="mx-auto mt-9 grid max-w-md grid-cols-3 gap-3">

          <Indicator
            label="Rest"
            value="Needs care"
          />

          <Indicator
            label="Stress"
            value="Present"
          />

          <Indicator
            label="Support"
            value="Helpful"
          />

        </div>


        <p className="mt-9 text-sm text-muted">
          Your responses indicate that you may benefit from additional self-care and support.
        </p>


        <a
          href="/recommendations"
          className="mt-6 inline-block"
        >

          <Button>
            View Personalized Suggestions
          </Button>

        </a>

      </main>

    </Layout>
  )
}


/* =========================================================
   INDICATOR
   ========================================================= */

function Indicator({
  label,
  value
}) {

  return (

    <div className="rounded-xl border border-line bg-white p-4">

      <div className="mx-auto h-2 w-10 rounded-full bg-[#b9d8c7]" />

      <p className="mt-3 text-xs text-muted">
        {label}
      </p>

      <p className="mt-1 text-xs font-medium text-ink">
        {value}
      </p>

    </div>
  )
}


/* =========================================================
   RECOMMENDATIONS
   ========================================================= */

function Recommendations({
  onLogout
}) {

  const cards = [

    [
      Wind,
      'Breathing',
      'A two-minute reset to soften the pace.',
      'bg-sage'
    ],

    [
      Music,
      'Calming music',
      'Put on a soundscape that meets your mood.',
      'bg-lavender'
    ],

    [
      Sparkles,
      'Mindfulness',
      'Notice one small thing in this moment.',
      'bg-sky'
    ],

    [
      BookOpen,
      'Journaling',
      'Give your thoughts somewhere kind to land.',
      'bg-blush'
    ],

    [
      Flower2,
      'Relaxation',
      'Create a small, screen-free pause.',
      'bg-mint'
    ],

    [
      Heart,
      'Positive affirmation',
      'Choose a gentle phrase to carry today.',
      'bg-sage'
    ]

  ]


  return (

    <Layout
      authenticated
      onLogout={onLogout}
    >

      <main className="mx-auto max-w-6xl px-5 py-12 lg:px-8">

        <p className="text-sm font-medium text-[#668a77]">
          Personalized suggestions
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Small steps, just for you.
        </h1>

        <p className="mt-3 max-w-xl leading-7 text-muted">
          A few low-pressure ideas based on your check-in. Take only what feels useful.
        </p>


        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {cards.map(
            ([icon, title, description, tint]) => (

              <RecommendationCard
                key={title}
                icon={icon}
                title={title}
                description={description}
                tint={tint}
              />

            )
          )}

        </div>

      </main>

    </Layout>
  )
}


/* =========================================================
   JOURNAL
   ========================================================= */

function Journal({
  user,
  onLogout
}) {

  const [text, setText] = useState('')
  const [mood, setMood] = useState('')
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)

  const moods = [
    '😊 Good',
    '😐 Okay',
    '😔 Low',
    '😟 Anxious',
    '😴 Tired'
  ]


  const saveReflection = async () => {

    if (!text.trim()) {

      alert('Please write something before saving.')
      return

    }


    try {

      setSaving(true)

      await journalAPI.createEntry(
        user._id,
        text.trim(),
        mood
      )

      setSaved(true)
      setText('')

    } catch (error) {

      console.error('Journal error:', error)

      alert(
        error.message ||
        'Unable to save your reflection.'
      )

    } finally {

      setSaving(false)

    }

  }


  return (

    <Layout
      authenticated
      onLogout={onLogout}
    >

      <main className="mx-auto max-w-3xl px-5 py-12">

        <p className="text-sm font-medium text-[#668a77]">
          Your private corner
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          How are you feeling today?
        </h1>


        <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">

          <label
            className="sr-only"
            htmlFor="reflection"
          >
            Write your reflection
          </label>


          <textarea
            id="reflection"
            value={text}
            onChange={e =>
              setText(e.target.value)
            }
            placeholder="Write whatever is on your mind..."
            className="min-h-48 w-full resize-y border-0 bg-transparent text-base leading-7 outline-none placeholder:text-muted"
          />


          <fieldset className="mt-6 border-t border-line pt-6">

            <legend className="text-sm font-medium">
              A little mood check
            </legend>


            <div className="mt-3 flex flex-wrap gap-2">

              {moods.map(m => (

                <button
                  key={m}
                  type="button"
                  onClick={() => setMood(m)}
                  className={`rounded-lg border px-3 py-2 text-sm transition ${
                    mood === m
                      ? 'border-[#88b39e] bg-mint'
                      : 'border-line hover:bg-canvas'
                  }`}
                >
                  {m}
                </button>

              ))}

            </div>

          </fieldset>


          <div className="mt-7 flex items-center gap-4">

            <Button
              onClick={saveReflection}
              disabled={saving}
            >
              {saving
                ? 'Saving...'
                : 'Save Reflection'}
            </Button>


            {saved && (

              <span className="text-sm text-[#668a77]">
                Saved successfully.
              </span>

            )}

          </div>

        </div>

      </main>

    </Layout>
  )
}


/* =========================================================
   PROFILE
   ========================================================= */

function ProfilePage({
  user,
  setUser,
  onLogout
}) {

  const navigate = useNavigate()


  const [name, setName] = useState(
    user?.name || ''
  )

  const [email, setEmail] = useState(
    user?.email || ''
  )

  const [saving, setSaving] = useState(false)


  const saveProfile = async e => {

    e.preventDefault()


    try {

      setSaving(true)

      const response =
        await userAPI.updateUser(
          user._id,
          {
            name: name.trim() || 'Friend',
            email: email.trim()
          }
        )


      const updatedUser =
        response.user


      localStorage.setItem(
        'mindease-user',
        JSON.stringify(updatedUser)
      )


      setUser(updatedUser)

      setName(updatedUser.name || '')
      setEmail(updatedUser.email || '')

      alert(
        'Account information updated successfully.'
      )

    } catch (error) {

      console.error('Profile error:', error)

      alert(
        error.message ||
        'Unable to update account.'
      )

    } finally {

      setSaving(false)

    }

  }


  return (

    <Layout
      authenticated
      onLogout={onLogout}
    >

      <main className="mx-auto max-w-3xl px-5 py-12">

        <button
          type="button"
          onClick={() =>
            navigate('/settings')
          }
          className="text-sm text-muted hover:text-ink"
        >
          ← Back to Settings
        </button>


        <div className="mt-8">

          <p className="text-sm font-medium text-[#668a77]">
            Account
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Manage Account
          </h1>

          <p className="mt-3 text-muted">
            View and update your account information.
          </p>

        </div>


        <form
          onSubmit={saveProfile}
          className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8"
        >

          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint">
            <User size={28} />
          </div>


          <div className="mt-8 grid gap-5">

            <label className="grid gap-2 text-sm font-medium">

              Full Name

              <input
                type="text"
                value={name}
                onChange={e =>
                  setName(e.target.value)
                }
                className="h-11 rounded-xl border border-line bg-canvas px-3.5 outline-none focus:border-[#88b39e]"
              />

            </label>


            <label className="grid gap-2 text-sm font-medium">

              Email Address

              <input
                type="email"
                value={email}
                onChange={e =>
                  setEmail(e.target.value)
                }
                className="h-11 rounded-xl border border-line bg-canvas px-3.5 outline-none focus:border-[#88b39e]"
              />

            </label>


            <button
              type="submit"
              disabled={saving}
              className="mt-2 w-fit rounded-xl bg-[#668a77] px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
            >
              {saving
                ? 'Saving...'
                : 'Save Changes'}
            </button>

          </div>

        </form>

      </main>

    </Layout>
  )
}


/* =========================================================
   PROTECTED ROUTE
   ========================================================= */

function Protected({
  signedIn,
  children
}) {

  return signedIn
    ? children
    : <Navigate to="/" replace />
}


/* =========================================================
   APP
   ========================================================= */

export default function App() {

  const [splash, setSplash] =
    useState(true)

  const [user, setUser] =
    useState(getUser)


  useEffect(() => {

    const id = setTimeout(
      () => setSplash(false),
      2100
    )

    return () =>
      clearTimeout(id)

  }, [])


  /* =======================================================
     LOGIN / SIGNUP
     ======================================================= */

  const login = async (
    name,
    password,
    email = ''
  ) => {

    try {

      const isSignup =
        !!name && !!email


      let response


      if (isSignup) {

        response =
          await authAPI.register(
            name,
            email,
            password
          )

      } else {

        response =
          await authAPI.login(
            email,
            password
          )

      }


      const userData =
        response.user


      localStorage.setItem(
        'mindease-user',
        JSON.stringify(userData)
      )


      setUser(userData)


      return userData

    } catch (error) {

      console.error(
        'Authentication error:',
        error
      )

      alert(
        error.message ||
        'Authentication failed.'
      )

      throw error
    }

  }


  /* =======================================================
     LOGOUT
     ======================================================= */

  const logout = () => {

    localStorage.removeItem(
      'mindease-user'
    )

    localStorage.removeItem(
      'mindease-password'
    )

    setUser(null)
  }


  if (splash) {
    return <SplashScreen />
  }


  const protectedPage = child => (

    <Protected signedIn={!!user}>
      {child}
    </Protected>

  )


  return (

    <Routes>


      {/* HOME */}

      <Route
        path="/"
        element={
          <Landing
            signedIn={!!user}
          />
        }
      />


      {/* LOGIN */}

      <Route
        path="/login"
        element={
          <AuthPage
            onLogin={login}
          />
        }
      />


      {/* SIGNUP */}

      <Route
        path="/signup"
        element={
          <AuthPage
            signup
            onLogin={login}
          />
        }
      />


      {/* DASHBOARD */}

      <Route
        path="/dashboard"
        element={
          protectedPage(
            <Dashboard
              name={
                user?.name ||
                'Friend'
              }
              onActivity={path =>
                window.location.assign(path)
              }
              onLogout={logout}
            />
          )
        }
      />


      {/* ASSESSMENT */}

      <Route
        path="/assessment"
        element={
          protectedPage(
            <Assessment
              user={user}
              onLogout={logout}
            />
          )
        }
      />


      {/* RESULTS */}

      <Route
        path="/results"
        element={
          protectedPage(
            <Results
              onLogout={logout}
            />
          )
        }
      />


      {/* RECOMMENDATIONS */}

      <Route
        path="/recommendations"
        element={
          protectedPage(
            <Recommendations
              onLogout={logout}
            />
          )
        }
      />


      {/* JOURNAL */}

      <Route
        path="/journal"
        element={
          protectedPage(
            <Journal
              user={user}
              onLogout={logout}
            />
          )
        }
      />


      {/* CHAT */}

      <Route
        path="/chat"
        element={
          protectedPage(
            <Layout
              authenticated
              onLogout={logout}
            >
              <ChatPage />
            </Layout>
          )
        }
      />


      {/* MUSIC */}

      <Route
        path="/music"
        element={
          protectedPage(
            <Layout
              authenticated
              onLogout={logout}
            >
              <MusicPage />
            </Layout>
          )
        }
      />


      {/* GAMES */}

      <Route
        path="/games"
        element={
          protectedPage(
            <Layout
              authenticated
              onLogout={logout}
            >
              <GamesPage />
            </Layout>
          )
        }
      />


      {/* BREATHING */}

      <Route
        path="/breathing"
        element={
          protectedPage(
            <Layout
              authenticated
              onLogout={logout}
            >
              <BreathingPage />
            </Layout>
          )
        }
      />


      {/* VIDEOS */}

      <Route
        path="/videos"
        element={
          protectedPage(
            <Layout
              authenticated
              onLogout={logout}
            >
              <VideosPage />
            </Layout>
          )
        }
      />


      {/* JOKES */}

      <Route
        path="/jokes"
        element={
          protectedPage(
            <Layout
              authenticated
              onLogout={logout}
            >
              <JokesPage />
            </Layout>
          )
        }
      />


      {/* SETTINGS */}

      <Route
        path="/settings"
        element={
          protectedPage(
            <Layout
              authenticated
              onLogout={logout}
            >
              <SettingsPage
                user={user}
                onLogout={logout}
              />
            </Layout>
          )
        }
      />


      {/* PROFILE */}

      <Route
        path="/profile"
        element={
          protectedPage(
            <ProfilePage
              user={user}
              setUser={setUser}
              onLogout={logout}
            />
          )
        }
      />


      {/* UNKNOWN */}

      <Route
        path="*"
        element={
          <Navigate
            to="/"
            replace
          />
        }
      />

    </Routes>
  )
}