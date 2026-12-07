'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '../../../components/DashboardLayout';
import ProtectedRoute from '../../../components/ProtectedRoute';
import api from '../../../lib/api';

type WalletData = {
  employee?: {
    employeeCode?: string;
    department?: string;
    designation?: string;
    organization?: { name?: string; currency?: string };
    user?: { firstName?: string; lastName?: string };
  };
  wallet?: { spendableBalance?: number; loyaltyBalance?: number; lifetimeBalance?: number };
  recentActivity?: Array<{
    id: string;
    type: string;
    amount: number;
    description: string;
    reference?: string;
    createdAt: string;
  }>;
};

const money = (value = 0) => Number(value).toLocaleString('en-IN');
const debitTypes = ['REDEMPTION'];

export default function EmployeeMyBpPage() {
  const [data, setData] = useState<WalletData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const fetchWallet = async () => {
      try {
        const res = await api.get('/employees/me');
        if (active && res.data.success) setData(res.data.data);
      } catch (err: any) {
        if (active) setError(err.response?.data?.message || err.message || 'Unable to load your wallet.');
      } finally {
        if (active) setIsLoading(false);
      }
    };
    fetchWallet();
    return () => { active = false; };
  }, []);

  const wallet = data?.wallet || {};
  const transactions = data?.recentActivity || [];
  const employee = data?.employee;

  return (
    <ProtectedRoute allowedRoles={['EMPLOYEE']}>
      <DashboardLayout allowedRoles={['EMPLOYEE']}>
        <div className="wallet-page">
          <div className="wallet-page-heading">
            <div>
              <div className="page-eyebrow">EMPLOYEE ACCOUNT</div>
              <h1>My wallet</h1>
              <p>View your Brownie Points balance and account activity.</p>
            </div>
            <Link href="/employee/activity" className="btn btn-outline-secondary btn-sm">
              <i className="bi bi-clock-history me-2" />Full activity
            </Link>
          </div>

          {error && <div className="alert alert-danger" role="alert">{error}</div>}

          {isLoading ? (
            <div className="wallet-loading" role="status">Loading wallet details…</div>
          ) : (
            <>
              <section className="wallet-balance-panel" aria-label="Available wallet balance">
                <div className="wallet-balance-copy">
                  <span>AVAILABLE BALANCE</span>
                  <div className="wallet-balance-number">{money(wallet.spendableBalance)} <small>BP</small></div>
                  <p>Points currently available in your wallet</p>
                </div>
                <div className="wallet-account-meta">
                  <span>ACCOUNT HOLDER</span>
                  <strong>{employee?.user?.firstName || ''} {employee?.user?.lastName || ''}</strong>
                  <span>EMPLOYEE ID</span>
                  <strong>{employee?.employeeCode || '—'}</strong>
                  <span>ORGANIZATION</span>
                  <strong>{employee?.organization?.name || '—'}</strong>
                </div>
              </section>

              <section className="wallet-summary-grid" aria-label="Wallet summary">
                <article className="wallet-summary-card">
                  <span className="wallet-summary-label">Spendable balance</span>
                  <strong>{money(wallet.spendableBalance)} <small>BP</small></strong>
                  <p>Available to use</p>
                </article>
                <article className="wallet-summary-card">
                  <span className="wallet-summary-label">Loyalty balance</span>
                  <strong>{money(wallet.loyaltyBalance)} <small>BP</small></strong>
                  <p>Linked to tenure milestones</p>
                </article>
                <article className="wallet-summary-card">
                  <span className="wallet-summary-label">Lifetime points earned</span>
                  <strong>{money(wallet.lifetimeBalance)} <small>BP</small></strong>
                  <p>Cumulative points credited</p>
                </article>
              </section>

              <section className="wallet-transactions">
                <div className="wallet-section-heading">
                  <div>
                    <h2>Recent transactions</h2>
                    <p>Your latest wallet entries</p>
                  </div>
                  <Link href="/employee/activity">View all <i className="bi bi-arrow-right ms-1" /></Link>
                </div>
                {transactions.length === 0 ? (
                  <div className="wallet-empty">No wallet transactions have been recorded yet.</div>
                ) : (
                  <div className="table-responsive">
                    <table className="table wallet-table align-middle mb-0">
                      <thead><tr><th>TRANSACTION</th><th>REFERENCE</th><th>DATE</th><th className="text-end">POINTS</th></tr></thead>
                      <tbody>
                        {transactions.slice(0, 6).map((tx) => {
                          const isDebit = debitTypes.includes(tx.type);
                          return <tr key={tx.id}>
                            <td><strong>{tx.description || tx.type}</strong><span className="wallet-transaction-type">{tx.type.replaceAll('_', ' ')}</span></td>
                            <td className="text-muted">{tx.reference || '—'}</td>
                            <td className="text-muted">{new Date(tx.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                            <td className={`text-end wallet-amount ${isDebit ? 'debit' : 'credit'}`}>{isDebit ? '−' : '+'}{money(tx.amount)} BP</td>
                          </tr>;
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
              <p className="wallet-footnote"><i className="bi bi-info-circle me-2" />Your wallet balance is maintained by the Brownie Points account system. Contact your HR team if a transaction looks incorrect.</p>
            </>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
