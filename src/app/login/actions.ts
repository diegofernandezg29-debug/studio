'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// IMPORTANT: This is a simple, non-secure password for demonstration purposes.
// In a real-world application, use a robust authentication system (e.g., Clerk, NextAuth, Lucia).
const APP_PASSWORD = 'password123'

export async function login(prevState: { error: string } | undefined, formData: FormData) {
  const password = formData.get('password')

  if (password === APP_PASSWORD) {
    cookies().set('session', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // One week
      path: '/',
    })
    redirect('/dashboard')
  }

  return { error: 'Invalid password. Please try again.' }
}

export async function logout() {
  cookies().delete('session')
  redirect('/login')
}
