// src/app/(auth)/register/page.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, User, Loader2, ArrowRight } from 'lucide-react'
import { signIn } from 'next-auth/react'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return }
    if (form.password.length < 8) { toast.error('Password must be at least 8 characters'); return }

    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error ?? 'Registration failed')
      }
      await signIn('credentials', { email: form.email, password: form.password, redirect: false })
      toast.success('Account created! Welcome to Kaif\'s ☕')
      router.push('/')
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-kaif-400 to-kaif-600 flex items-center justify-center mx-auto mb-4">
            <span className="text-[#0d0905] font-display font-bold text-2xl">K</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-cream-100">Create account</h1>
          <p className="text-cream-400 mt-1 text-sm">Join Kaif&apos;s, it&apos;s completely free</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-[#150e07] border border-kaif-800/30 rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-xs text-cream-400 mb-1.5 font-medium">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-500" />
              <input
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="input-field w-full pl-11 pr-4 py-3.5 rounded-xl text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-cream-400 mb-1.5 font-medium">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-500" />
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="input-field w-full pl-11 pr-4 py-3.5 rounded-xl text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-cream-400 mb-1.5 font-medium">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-500" />
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Min. 8 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                className="input-field w-full pl-11 pr-11 py-3.5 rounded-xl text-sm"
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-cream-500 hover:text-cream-300 transition-colors">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs text-cream-400 mb-1.5 font-medium">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-500" />
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Repeat password"
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                required
                className="input-field w-full pl-11 pr-4 py-3.5 rounded-xl text-sm"
              />
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.97 }}
            className="btn-primary w-full py-4 rounded-xl text-base flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {loading
              ? <><Loader2 className="w-5 h-5 animate-spin" /> Creating account...</>
              : <>Create Account <ArrowRight className="w-4 h-4" /></>
            }
          </motion.button>

          <p className="text-xs text-cream-600 text-center">
            By signing up, you agree to our{' '}
            <Link href="#" className="text-kaif-500 hover:text-kaif-400">Terms</Link>
            {' '}and{' '}
            <Link href="#" className="text-kaif-500 hover:text-kaif-400">Privacy Policy</Link>
          </p>
        </form>

        <p className="text-center text-sm text-cream-500 mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-kaif-400 hover:text-kaif-300 font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
