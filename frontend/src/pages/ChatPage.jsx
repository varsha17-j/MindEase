import { useEffect, useState } from 'react'
import { Send } from 'lucide-react'

import ModuleHeader from '../components/ModuleHeader'
import ChatMessage from '../components/ChatMessage'

import { chatAPI } from '../api'


const getUser = () => {

  try {

    return JSON.parse(
      localStorage.getItem('mindease-user')
    )

  } catch {

    return null

  }

}


const replies = {

  stressed:
    'That sounds like a lot to carry. Would you like to take a short breathing break or talk about what has been making today difficult?',

  anxious:
    'It can help to slow the moment down. Try noticing one thing you can see, hear, and feel right now.',

  low:
    'I’m glad you shared that. A small act of care — a drink of water, some music, or a kind message — can be a gentle next step.',

  tired:
    'It sounds like you may need a little space to recharge. You could try a short break, some calming music, or a few slow breaths.',

  happy:
    'That’s lovely to hear. What made today feel good?'

}


function reply(text) {

  const lower =
    text.toLowerCase()

  return (
    Object.entries(replies)
      .find(([key]) =>
        lower.includes(key)
      )?.[1]
    ||
    'Thank you for putting that into words. I’m here to listen — would you like to share a little more about how this feels today?'
  )

}


export default function ChatPage() {

  const [messages, setMessages] =
    useState([
      {
        role: 'assistant',
        text: "Hi, I'm here for a gentle moment of conversation. How are you feeling today?"
      }
    ])


  const [value, setValue] =
    useState('')


  const [typing, setTyping] =
    useState(false)


  const [loadingHistory, setLoadingHistory] =
    useState(true)


  const user = getUser()


  /* =======================================================
     LOAD CHAT HISTORY
     ======================================================= */

  useEffect(() => {

    const loadHistory = async () => {

      if (!user?._id) {

        setLoadingHistory(false)
        return

      }


      try {

        const response =
          await chatAPI.getHistory(
            user._id
          )


        if (
          response.messages &&
          response.messages.length > 0
        ) {

          setMessages(
            response.messages.map(message => ({
              role: message.role,
              text: message.text
            }))
          )

        }

      } catch (error) {

        console.error(
          'Chat history error:',
          error
        )

      } finally {

        setLoadingHistory(false)

      }

    }


    loadHistory()

  }, [user?._id])


  /* =======================================================
     SEND MESSAGE
     ======================================================= */

  const send = async (
    text = value
  ) => {

    const cleanText =
      text.trim()


    if (
      !cleanText ||
      typing ||
      !user?._id
    ) {

      return

    }


    setMessages(m => [

      ...m,

      {
        role: 'user',
        text: cleanText
      }

    ])


    setValue('')
    setTyping(true)


    try {

      const response =
        await chatAPI.sendMessage(
          user._id,
          cleanText
        )


      setMessages(m => [

        ...m,

        {
          role: 'assistant',
          text:
            response.response ||
            reply(cleanText)
        }

      ])

    } catch (error) {

      console.error(
        'Chat error:',
        error
      )


      setMessages(m => [

        ...m,

        {
          role: 'assistant',
          text:
            "I'm having trouble connecting right now. Please try again."
        }

      ])

    } finally {

      setTyping(false)

    }

  }


  return (

    <main className="mx-auto max-w-4xl px-5 py-10 lg:px-8">

      <ModuleHeader
        title="Let's talk."
        description="Sometimes putting your thoughts into words can help you feel a little lighter."
      />


      <div className="rounded-2xl border border-line bg-[#fcfefd] shadow-soft">

        <div
          className="min-h-[370px] space-y-4 p-5 sm:p-7"
          aria-live="polite"
        >

          {loadingHistory ? (

            <div className="text-sm text-muted">
              Loading your conversation...
            </div>

          ) : (

            messages.map((m, i) => (

              <ChatMessage
                key={i}
                message={m}
              />

            ))

          )}


          {typing && (

            <div className="text-sm text-muted">

              MindEase is typing

              <span className="animate-pulse">
                …
              </span>

            </div>

          )}

        </div>


        <div className="border-t border-line p-4">

          <div className="mb-3 flex flex-wrap gap-2">

            {[
              'Feeling stressed',
              'Feeling anxious',
              'Feeling low',
              'Need motivation',
              'Just want to talk'
            ].map(s => (

              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                disabled={typing}
                className="rounded-full border border-line bg-white px-3 py-1.5 text-xs text-muted hover:bg-mint hover:text-ink disabled:opacity-50"
              >
                {s}
              </button>

            ))}

          </div>


          <form
            onSubmit={e => {
              e.preventDefault()
              send()
            }}
            className="flex gap-2"
          >

            <label
              className="sr-only"
              htmlFor="chat-message"
            >
              Your message
            </label>


            <input
              id="chat-message"
              value={value}
              onChange={e =>
                setValue(e.target.value)
              }
              placeholder="Write what's on your mind…"
              className="h-11 min-w-0 flex-1 rounded-xl border border-line bg-white px-4 outline-none focus:border-[#88b39e]"
            />


            <button
              type="submit"
              aria-label="Send message"
              className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-white disabled:opacity-40"
              disabled={
                !value.trim() ||
                typing
              }
            >

              <Send size={18} />

            </button>

          </form>

        </div>

      </div>


      <p className="mt-5 text-center text-xs leading-5 text-muted">

        MindEase provides supportive wellness guidance and is not a substitute for professional mental health care.

      </p>

    </main>
  )
}