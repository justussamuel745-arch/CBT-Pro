import { MemoryRouter, Routes, Route } from 'react-router'
import { vi, it, expect, describe, beforeEach, afterEach } from 'vitest'
import UserEvent from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/react'
import { SigninForm } from '@/features/auth/forms/SigninForm'
import EmailAuth from '@/features/auth/EmailAuth'
import { ToastProvider } from '@/features/auth/components/AuthFeedback'

const mockSignin = vi.fn()

vi.mock('@/stores/authStore', () => ({
  authStore: (selector) => selector({
    signin: mockSignin
  })
}))

const mockFetchUser = vi.fn()
const mockFetchHistory = vi.fn()

vi.mock('@/stores/userStore', () => ({
  userStore: (selector) => selector({
    fetchUserInfo: mockFetchUser,
    fetchUserHistory: mockFetchHistory
  })
}))

const mockDashboardInfo = vi.fn().mockResolvedValue({})

vi.mock('@/stores/scheduledExamStore', () => ({
  scheduledExamStore: (selector) => selector({
    getDashboardInfo: mockDashboardInfo
  })
}))

function renderWithProviders(element, path = '/auth/email') {
  return render(
    <ToastProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/auth/email" element={element} />
        </Routes>
      </MemoryRouter>
    </ToastProvider>
  )
}

describe('EmailAuth page', () => {
  it('should show the sign in form by default', () => {
    renderWithProviders(<EmailAuth />)

    expect(screen.getByText('Welcome Back')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument()
  })

  it('should switch to sign up with the link at the bottom', async () => {
    const user = UserEvent.setup()
    renderWithProviders(<EmailAuth />)

    await user.click(screen.getByRole('button', { name: 'Sign up free' }))

    expect(await screen.findByText('Create your account')).toBeInTheDocument()
    expect(screen.getByText('Optional')).toBeInTheDocument()
  })
})

describe('SigninForm', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  beforeEach(() => {
    renderWithProviders(<SigninForm onCreateAccount={vi.fn()} />)
  })

  it('should render the email and password fields', () => {
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
  })

  it('should display an error message when both fields are empty and user tries to submit', async () => {
    const user = UserEvent.setup()

    await user.click(screen.getByRole('button', { name: 'Sign In' }))

    expect(await screen.findByText('Email address is required.')).toBeInTheDocument()
    expect(await screen.findByText('Password is required.')).toBeInTheDocument()
    expect(mockSignin).not.toHaveBeenCalled()
  })

  it('should not accept an invalid email', async () => {
    const user = UserEvent.setup()

    await user.type(screen.getByLabelText('Email Address'), 'invalidemail')
    await user.click(screen.getByRole('button', { name: 'Sign In' }))

    expect(await screen.findByText('Enter a valid email address.')).toBeInTheDocument()
  })

  it('should sign in and load the user data when all fields are valid', async () => {
    const user = UserEvent.setup()

    await user.type(screen.getByLabelText('Email Address'), 'test@gmail.com')
    await user.type(screen.getByLabelText('Password'), 'testpassword123')
    await user.click(screen.getByRole('button', { name: 'Sign In' }))

    await waitFor(() => {
      expect(mockSignin).toHaveBeenCalledWith({
        email: 'test@gmail.com',
        password: 'testpassword123'
      })
    })

    await waitFor(() => {
      expect(mockFetchUser).toHaveBeenCalled()
      expect(mockFetchHistory).toHaveBeenCalled()
      expect(mockDashboardInfo).toHaveBeenCalled()
    })

    expect(await screen.findByText('Welcome back!')).toBeInTheDocument()
  })
})