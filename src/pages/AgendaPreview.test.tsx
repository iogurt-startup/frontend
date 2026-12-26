import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { AgendaPreview } from './AgendaPreview'

test('abre um atendimento por vez e limpa a seleção ao trocar de dia', async () => {
  const user = userEvent.setup()
  render(<AgendaPreview />)
  const luna = screen.getByRole('button', { name: /Luna/ })
  await user.click(luna)
  expect(luna).toHaveTextContent('Ana Lima')
  await user.click(screen.getByRole('button', { name: /Bento/ }))
  expect(luna).toHaveAttribute('aria-expanded', 'false')
  expect(screen.getByText(/João Reis/)).toBeVisible()
  await user.click(screen.getByRole('button', { name: /Dom, 22/ }))
  expect(screen.getByText(/Nenhum atendimento/)).toBeVisible()
  await user.click(screen.getByRole('button', { name: /Qua, 18/ }))
  expect(screen.getByRole('button', { name: /Bento/ })).toHaveAttribute(
    'aria-expanded',
    'false',
  )
})
