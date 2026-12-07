'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import styles from './login.module.css';

type DemoAccount = {
  title: string;
  email: string;
  password: string;
  icon: string;
};

const demoAccounts: DemoAccount[] = [
  {
    title: 'Super Admin',
    email: 'superadmin@browniepoints.com',
    password: 'Admin@123456',
    icon: 'bi-person-fill',
  },
  {
    title: 'HR Manager (Acme Tech)',
    email: 'hr@acme.com',
    password: 'Hr@123456',
    icon: 'bi-people-fill',
  },
  {
    title: 'Employee (Alex Miller)',
    email: 'alex.miller@acme.com',
    password: 'Employee@123',
    icon: 'bi-person-badge-fill',
  },
];

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const user = await login(email, password);
      if (user.role === 'SUPER_ADMIN') {
        router.push('/admin');
      } else if (user.role === 'HR_MANAGER') {
        router.push('/hr');
      } else {
        router.push('/employee');
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          err.message ||
          'Authentication failed. Please verify your credentials.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillDemo = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError(null);
  };

  return (
    <main id="main-content" tabIndex={-1} className={styles.loginPage}>
      <div className={styles.backgroundGlow} aria-hidden="true" />
      <div className={`${styles.wave} ${styles.waveOne}`} aria-hidden="true" />
      <div className={`${styles.wave} ${styles.waveTwo}`} aria-hidden="true" />

      <div className={styles.pageShell}>
        <section className={styles.introPanel} aria-label="Brownie Points platform overview">
          <Link href="/" className={styles.brand} aria-label="Brownie Points Homepage">
            <span className={styles.brandMark}>BP</span>
            <span className={styles.brandName}>Brownie Points</span>
          </Link>

          <div className={styles.introContent}>
            <h1 className={styles.heroTitle}>
              Enterprise
              <span>Portal</span>
            </h1>
            <p className={styles.heroDescription}>
              A unified platform to manage rewards, engagement, and recognition across your organization.
            </p>

            <div className={styles.featureList}>
              <div className={styles.featureItem}>
                <span className={styles.featureIcon} aria-hidden="true"><i className="bi bi-star" /></span>
                <span><strong>Employee Recognition</strong><small>Acknowledge and reward contributions</small></span>
              </div>
              <div className={styles.featureItem}>
                <span className={styles.featureIcon} aria-hidden="true"><i className="bi bi-layers" /></span>
                <span><strong>Points &amp; Rewards</strong><small>Track, redeem and manage points</small></span>
              </div>
              <div className={styles.featureItem}>
                <span className={styles.featureIcon} aria-hidden="true"><i className="bi bi-bar-chart-line-fill" /></span>
                <span><strong>Insights &amp; Reports</strong><small>Measure engagement and impact</small></span>
              </div>
            </div>
          </div>

          <p className={styles.panelFootnote}>A smarter way to recognize great work.</p>
        </section>

        <section className={styles.formPanel} aria-label="Enterprise sign in">
          <div className={styles.loginCard}>
            <div className={styles.cardHeading}>
              <span className={styles.cardEyebrow}>WELCOME BACK</span>
              <h2>Enterprise Portal Sign In</h2>
              <p>Enter your corporate credentials or select a pre-configured demo account below.</p>
            </div>

            {error && (
              <div id="login-error-msg" className={styles.errorMessage} role="alert" aria-live="assertive">
                <i className="bi bi-exclamation-triangle-fill" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className={styles.loginForm}>
              <div className={styles.fieldGroup}>
                <label htmlFor="login-email" className={styles.fieldLabel}>
                  Work Email Address <span aria-hidden="true">*</span>
                </label>
                <div className={styles.inputWrap}>
                  <i className={`bi bi-envelope ${styles.inputIcon}`} aria-hidden="true" />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-required="true"
                    aria-describedby={error ? 'login-error-msg' : undefined}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="login-password" className={styles.fieldLabel}>
                  Password <span aria-hidden="true">*</span>
                </label>
                <div className={styles.inputWrap}>
                  <i className={`bi bi-lock ${styles.inputIcon}`} aria-hidden="true" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    aria-required="true"
                    aria-describedby={error ? 'login-error-msg' : undefined}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
                {isSubmitting ? <><span className={styles.spinner} /> Signing In...</> : <>Sign In to Dashboard <i className="bi bi-arrow-right" aria-hidden="true" /></>}
              </button>
            </form>


            <div className={styles.cardFooter}>
              <Link href="/" className={styles.homeButton}>
                <i className="bi bi-arrow-left" aria-hidden="true" /> Back to Homepage
              </Link>
              <span className={styles.secureNote}><i className="bi bi-shield-check" aria-hidden="true" /> Secure enterprise access</span>
            </div>
          </div>
          <p className={styles.copyright}>Brownie Points Enterprise Infrastructure &copy; {new Date().getFullYear()}</p>
        </section>
      </div>
    </main>
  );
}
