import { useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import ReCAPTCHA from 'react-google-recaptcha';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import PeaceChannelLogo from '../components/common/PeaceChannelLogo';
import WaveBackground from '../components/common/WaveBackground';
import Loader from '../components/common/Loader';
import { validateLoginForm } from '../utils/validators';

const RECAPTCHA_SITE_KEY = (import.meta.env.VITE_RECAPTCHA_SITE_KEY || '').trim();

function getReadableAuthError(error) {
  const code = error?.code || '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password.';
    case 'auth/invalid-email':
      return 'Please enter a valid Email ID.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please try again later.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection.';
    default:
      return error?.message || 'Unable to sign in. Please try again.';
  }
}

export default function Login() {
  const navigate = useNavigate();
  const { isAuthenticated, loading, login } = useAuth();
  const recaptchaRef = useRef(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return <Loader fullScreen />;
  }

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  const handleFieldChange = (field, value) => {
    if (field === 'email') setEmail(value);
    if (field === 'password') setPassword(value);

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateLoginForm({ email, password });

    if (RECAPTCHA_SITE_KEY && !captchaToken) {
      validationErrors.captcha = 'Please complete the reCAPTCHA verification';
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      await login(email.trim(), password);
      toast.success('Login successful');
      navigate('/home', { replace: true });
    } catch (error) {
      const message = getReadableAuthError(error);
      toast.error(message);
      if (recaptchaRef.current) {
        recaptchaRef.current.reset();
        setCaptchaToken('');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-split">
        <section className="login-card" aria-label="Admin Login">
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '26px',
            }}
          >
            <PeaceChannelLogo variant="banner" />
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '25px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              textAlign: 'center',
              margin: '0 0 8px 0',
              letterSpacing: '0.02em',
            }}
          >
            LOGIN
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '15px',
              fontWeight: 500,
              color: 'var(--text-muted)',
              textAlign: 'center',
              margin: '0 0 28px 0',
            }}
          >
            Welcome back, please enter the below fields
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                Email ID
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                className="form-input"
                placeholder="Enter your Email ID"
                value={email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                disabled={submitting}
              />
              {errors.email && (
                <p className="validateErrorTxt" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => handleFieldChange('password', e.target.value)}
                disabled={submitting}
              />
              {errors.password && (
                <p className="validateErrorTxt" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            {RECAPTCHA_SITE_KEY && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  margin: '20px 0',
                }}
              >
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={RECAPTCHA_SITE_KEY}
                  onChange={(token) => {
                    setCaptchaToken(token || '');
                    if (errors.captcha) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.captcha;
                        return next;
                      });
                    }
                  }}
                  onExpired={() => setCaptchaToken('')}
                />
                {errors.captcha && (
                  <p className="validateErrorTxt" role="alert">
                    {errors.captcha}
                  </p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              style={{
                width: '100%',
                height: '57px',
                marginTop: RECAPTCHA_SITE_KEY ? '8px' : '24px',
                backgroundColor: submitting ? 'var(--color-btn-disabled)' : 'var(--color-primary)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 600,
                cursor: submitting ? 'not-allowed' : 'pointer',
                transition: 'background-color 0.15s ease',
              }}
            >
              {submitting ? 'Logging in...' : 'Log In'}
            </button>
          </form>
        </section>

        <aside className="login-panel" aria-hidden="true">
          <WaveBackground />
        </aside>
      </div>
    </main>
  );
}
