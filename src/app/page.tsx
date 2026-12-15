'use client'

import { useChat } from '@ai-sdk/react'
import { useState } from 'react'

export default function Home() {
  const [input, setInput] = useState('')
  const { messages, sendMessage, status } = useChat()

  const isLoading = status === 'submitted' || status === 'streaming'

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    void sendMessage({ text: input })
    setInput('')
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col px-4 py-10">
      <h1 className="text-xl font-semibold">Next.js AI Starter</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Streaming chat powered by Vercel AI SDK &amp; Next.js App Router.
      </p>

      <div className="mt-6 flex-1 space-y-4 overflow-y-auto">
        {messages.map((m) => (
          <div
            key={m.id}
            className="rounded-lg border border-neutral-200 p-3 text-sm"
          >
            <span className="font-mono text-xs font-semibold uppercase text-neutral-500">
              {m.role}
            </span>
            <div className="mt-1 whitespace-pre-wrap">
              {m.parts
                .filter((p) => p.type === 'text')
                .map((p, idx) => (
                  <span key={idx}>{p.text}</span>
                ))}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          className="flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {isLoading ? 'Thinking...' : 'Send'}
        </button>
      </form>
    </main>
  )
}
