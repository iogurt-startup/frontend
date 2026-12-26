import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, MailCheck } from 'lucide-react'
import { BoneSvg, FishSvg, PawSvg } from '../../components/auth/PetDecorations'
import { ClinicCodeInput } from '../../components/auth/ClinicCodeInput'
import { authService } from '../../lib/authService'
import {
  getErrorMessage,
  getValidationIssueMessage,
} from '../../lib/errorMessage'
import type { Clinic } from '../../types'
import '../../styles/auth.css'

export function TutorRegisterPage() {
  const [email, setEmail] = useState('')
  const [clinicCode, setClinicCode] = useState('')
  const [clinic, setClinic] = useState<Clinic | null>(null)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading || clinic?.code !== clinicCode) return
    setError('')
    setLoading(true)

    try {
      await authService.registerTutor({ email: email.trim(), clinicCode })
      setSubmitted(true)
    } catch (err: unknown) {
      setError(
        getValidationIssueMessage(err) ??
          getErrorMessage(
            err,
            'Não foi possível solicitar o cadastro. Tente novamente.',
          ),
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page relative">
      <PawSvg className="auth-deco auth-deco-paw" />
      <FishSvg className="auth-deco auth-deco-fish" />
      <BoneSvg className="auth-deco auth-deco-bone" />
      <PawSvg className="auth-deco auth-deco-paw2" />

      <Link to="/portal/login" className="forgot-back-link">
        <ChevronLeft size={20} /> Voltar ao portal
      </Link>

      <div className="auth-card forgot-card">
        <div className="auth-logo">
          <span className="auth-logo-text">Portal do Tutor</span>
        </div>
        {submitted ? (
          <div className="forgot-success" role="status">
            <MailCheck size={28} aria-hidden="true" />
            <h1 className="forgot-title">Confira seu e-mail</h1>
            <p className="forgot-description">
              Se o e-mail estiver no cadastro da clínica e o acesso ainda
              precisar ser ativado, você receberá um link para criar sua senha.
            </p>
            <p className="forgot-description">
              Confira também a pasta de spam. Se não receber, confirme seu
              e-mail com a clínica ou entre com a sua senha caso já tenha
              ativado a conta.
            </p>
            <Link to="/portal/login" className="btn btn-primary auth-submit">
              Ir para o login
            </Link>
          </div>
        ) : (
          <>
            <h1 className="forgot-title">Criar conta de tutor</h1>
            <p className="forgot-description">
              Use o e-mail que você informou à clínica e a sigla fornecida pela
              equipe. Você vai definir sua senha pelo link de primeiro acesso.
            </p>
            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="tutor-register-email">
                  E-mail
                </label>
                <input
                  id="tutor-register-email"
                  className="form-input"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  maxLength={254}
                  required
                />
              </div>
              <div className="form-group">
                <label
                  className="form-label"
                  htmlFor="tutor-register-clinic-code"
                >
                  Sigla da clínica
                </label>
                <ClinicCodeInput
                  id="tutor-register-clinic-code"
                  value={clinicCode}
                  onChange={setClinicCode}
                  onClinicResolved={setClinic}
                  disabled={loading}
                  required
                />
              </div>
              {error && (
                <div className="form-error" role="alert">
                  {error}
                </div>
              )}
              <button
                type="submit"
                className="btn btn-primary auth-submit"
                disabled={loading || clinic?.code !== clinicCode}
              >
                {loading ? 'Enviando…' : 'Enviar link de cadastro'}
              </button>
              <div className="auth-switch text-center">
                Já tem conta? <Link to="/portal/login">Entrar</Link>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
