import { Link } from 'react-router-dom'

import {
  ArrowLeft,
  LogOut,
  User,
  Lock
} from 'lucide-react'

import { userAPI } from '../api'


export default function SettingsPage({
  user,
  onLogout
}) {


  /* =====================================================
     LOGOUT
     ===================================================== */

  const handleLogout = () => {

    if (onLogout) {
      onLogout()
    }

  }


  /* =====================================================
     CHANGE PASSWORD
     ===================================================== */

  const handlePasswordChange = async e => {

    e.preventDefault()


    const currentPassword =
      e.target.currentPassword.value

    const newPassword =
      e.target.newPassword.value

    const confirmPassword =
      e.target.confirmPassword.value


    if (
      !currentPassword ||
      !newPassword ||
      !confirmPassword
    ) {

      alert(
        'Please fill in all fields.'
      )

      return

    }


    if (
      newPassword.length < 6
    ) {

      alert(
        'New password must be at least 6 characters.'
      )

      return

    }


    if (
      newPassword !== confirmPassword
    ) {

      alert(
        'New passwords do not match.'
      )

      return

    }


    if (!user?._id) {

      alert(
        'User information is missing. Please log in again.'
      )

      return

    }


    try {

      await userAPI.changePassword(
        user._id,
        currentPassword,
        newPassword
      )


      e.target.reset()


      alert(
        'Password changed successfully!'
      )

    } catch (error) {

      console.error(
        'Password change error:',
        error
      )


      alert(
        error.message ||
        'Unable to change password.'
      )

    }

  }


  return (

    <main className="mx-auto max-w-4xl px-5 py-12 lg:px-8">


      {/* BACK */}

      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
      >

        <ArrowLeft size={16} />

        Back to Dashboard

      </Link>


      {/* HEADING */}

      <div className="mt-8">

        <p className="text-sm font-medium text-[#668a77]">
          Account
        </p>


        <h1 className="mt-2 text-3xl font-semibold">
          Settings
        </h1>


        <p className="mt-3 text-muted">
          Manage your account and preferences.
        </p>

      </div>


      <div className="mt-8 space-y-4">


        {/* =================================================
            MANAGE ACCOUNT
            ================================================= */}

        <Link
          to="/profile"
          className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft transition hover:bg-canvas"
        >

          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mint">

            <User size={20} />

          </div>


          <div>

            <h2 className="font-semibold">
              Manage Account
            </h2>


            <p className="mt-1 text-sm text-muted">
              View and update your account information.
            </p>

          </div>

        </Link>


        {/* =================================================
            CHANGE PASSWORD
            ================================================= */}

        <div className="rounded-2xl border border-line bg-white p-6 shadow-soft">

          <div className="flex items-start gap-4">


            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-lavender">

              <Lock size={21} />

            </div>


            <div className="flex-1">

              <h2 className="text-lg font-semibold">
                Change Password
              </h2>


              <p className="mt-1 text-sm text-muted">
                Update your password to keep your account secure.
              </p>


              <form
                onSubmit={handlePasswordChange}
                className="mt-6 grid gap-4"
              >


                {/* CURRENT */}

                <label className="grid gap-2 text-sm font-medium">

                  Current Password

                  <input
                    name="currentPassword"
                    type="password"
                    placeholder="Enter current password"
                    required
                    className="h-11 rounded-xl border border-line bg-canvas px-3.5 outline-none transition focus:border-[#88b39e]"
                  />

                </label>


                {/* NEW */}

                <label className="grid gap-2 text-sm font-medium">

                  New Password

                  <input
                    name="newPassword"
                    type="password"
                    placeholder="Enter new password"
                    required
                    minLength={6}
                    className="h-11 rounded-xl border border-line bg-canvas px-3.5 outline-none transition focus:border-[#88b39e]"
                  />

                </label>


                {/* CONFIRM */}

                <label className="grid gap-2 text-sm font-medium">

                  Confirm New Password

                  <input
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm new password"
                    required
                    minLength={6}
                    className="h-11 rounded-xl border border-line bg-canvas px-3.5 outline-none transition focus:border-[#88b39e]"
                  />

                </label>


                <button
                  type="submit"
                  className="mt-2 w-fit rounded-xl bg-[#668a77] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
                >

                  Change Password

                </button>

              </form>

            </div>

          </div>

        </div>


        {/* =================================================
            LOGOUT
            ================================================= */}

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-4 rounded-2xl border border-red-200 bg-white p-5 text-left shadow-soft transition hover:bg-red-50"
        >

          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-100 text-red-600">

            <LogOut size={20} />

          </div>


          <div>

            <h2 className="font-semibold text-red-600">
              Logout
            </h2>


            <p className="mt-1 text-sm text-muted">
              Sign out of your MindEase account.
            </p>

          </div>

        </button>


      </div>

    </main>
  )
}