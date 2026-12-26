import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { expect, it, vi } from 'vitest'
import { authService } from '../../../lib/authService'
import { clinicService } from '../../../lib/clinicService'
import { TutorLoginPage } from '../TutorLoginPage'
import { TutorRegisterPage } from '../TutorRegisterPage'

vi.mock('../../../lib/authService', () => ({
  authService: { registerTutor: vi.fn() },
}))
vi.mock('../../../lib/clinicService', () => ({
  clinicService: { getClinicByCode: vi.fn() },
}))

it('abre o cadastro pelo portal e orienta o primeiro acesso por e-mail', async () => {
  const user = userEvent.setup()
  vi.mocked(clinicService.getClinicByCode).mockResolvedValue({
    id: 'clinic-1',
    code: 'PET-01',
    name: 'Clínica Pet',
  })
  vi.mocked(authService.registerTutor).mockResolvedValue(undefined)
  render(
    <MemoryRouter initialEntries={['/portal/login']}>
      <Routes>
        <Route path="/portal/login" element={<TutorLoginPage />} />
        <Route path="/portal/cadastro" element={<TutorRegisterPage />} />
      </Routes>
    </MemoryRouter>,
  )

  await user.click(screen.getByRole('link', { name: 'Criar conta' }))
  expect(
    screen.getByRole('heading', { name: 'Criar conta de tutor' }),
  ).toBeVisible()
  expect(
    screen.queryByRole('button', { name: /google/i }),
  ).not.toBeInTheDocument()
  const submit = screen.getByRole('button', { name: 'Enviar link de cadastro' })
  expect(submit).toBeDisabled()

  await user.type(screen.getByLabelText('E-mail'), 'tutor@example.com')
  await user.type(screen.getByLabelText('Sigla da clínica'), 'pet-01')
  await screen.findByText('Clínica Pet')
  await user.click(submit)
  expect(authService.registerTutor).toHaveBeenCalledWith({
    email: 'tutor@example.com',
    clinicCode: 'PET-01',
  })
  expect(
    await screen.findByRole('heading', { name: 'Confira seu e-mail' }),
  ).toBeVisible()
  await user.click(screen.getByRole('link', { name: 'Ir para o login' }))
  expect(screen.getByRole('button', { name: 'Entrar no portal' })).toBeVisible()
})
