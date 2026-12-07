import React from "react";
import Link from "next/link";

const awards = [
  { icon: "bi-award", label: "Milestone & Delivery", desc: "On-time releases, production deployments, sprint completions" },
  { icon: "bi-people", label: "Peer Collaboration", desc: "Cross-team documentation, mentorship, onboarding support" },
  { icon: "bi-layers", label: "Innovation", desc: "Process improvements, cost savings, performance gains" },
  { icon: "bi-shield-check", label: "Conduct & Integrity", desc: "Audit findings, incident responses, compliance adherence" },
];

function WalletPreview() {
  return (
    <div className="landing-product-preview" aria-label="Illustrative Brownie Points employee wallet preview">
      <div className="preview-topbar">
        <span className="preview-brand-mark">BP</span>
        <strong>Brownie Points</strong>
        <span className="preview-user"><i className="bi bi-person-circle" /></span>
      </div>
      <div className="preview-workspace">
        <aside className="preview-sidebar">
          <span className="preview-nav active"><i className="bi bi-grid" /> Dashboard</span>
          <span className="preview-nav"><i className="bi bi-wallet2" /> Wallet</span>
          <span className="preview-nav"><i className="bi bi-award" /> Recognition</span>
          <span className="preview-nav"><i className="bi bi-receipt" /> Transactions</span>
          <span className="preview-nav"><i className="bi bi-person" /> My Profile</span>
        </aside>
        <div className="preview-main">
          <div className="preview-heading">My Wallet</div>
          <div className="preview-balance">
            <span>Available Brownie Points</span>
            <strong>2,450 BP</strong>
            <span className="preview-view-link">View transactions <i className="bi bi-arrow-right" /></span>
            <div className="preview-chart" aria-hidden="true">{[18, 26, 34, 43, 52, 64, 76, 90].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
          </div>
          <div className="preview-metrics">
            <div><span className="metric-icon earned"><i className="bi bi-arrow-down-left" /></span><small>Total Earned</small><strong>3,000 BP</strong></div>
            <div><span className="metric-icon redeemed"><i className="bi bi-arrow-up-right" /></span><small>Redeemed</small><strong>550 BP</strong></div>
            <div><span className="metric-icon lifetime"><i className="bi bi-wallet2" /></span><small>Lifetime</small><strong>3,000 BP</strong></div>
          </div>
          <div className="preview-recent"><strong>Recent activity</strong><span>Recognition award <b>+200 BP</b></span><span>Team contribution <b>+150 BP</b></span></div>
        </div>
      </div>
      <div className="preview-caption"><i className="bi bi-shield-check" /> Employee wallet interface · Illustrative preview</div>
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 hero-copy">
              <span className="hero-eyebrow"><span /> Blockchain-verified employee recognition</span>
              <h1 className="hero-title">Recognition That&apos;s <em>Earned, Recorded</em> and Impossible to Dispute</h1>
              <p className="hero-body">Brownie Points replaces arbitrary reward programs with a transparent, deterministic points system — every award on-chain, every reason on record, every employee equal.</p>
              <div className="hero-cta-row">
                <Link href="/contact" className="btn btn-primary-cta">Request a Demo <i className="bi bi-arrow-right ms-2" aria-hidden="true" /></Link>
                <a href="#how-it-works" className="btn btn-ghost-cta"><i className="bi bi-stack me-2" aria-hidden="true" /> Explore Architecture</a>
              </div>
              <div className="hero-trust-line">
                <span><i className="bi bi-database-check" /> PostgreSQL source of truth</span>
                <span><i className="bi bi-building-check" /> Multi-tenant</span>
                <span><i className="bi bi-shield-lock" /> Audit ready</span>
              </div>
            </div>
            <div className="col-lg-6 hero-visual"><WalletPreview /></div>
          </div>
        </div>
      </section>
      <section className="recognition-strip" id="recognition" aria-label="Recognition categories">
        <div className="container"><div className="row g-0">
          {awards.map((a) => <div className="col-12 col-sm-6 col-lg-3" key={a.label}>
            <article className="recognition-item"><span className="recognition-icon"><i className={`bi ${a.icon}`} aria-hidden="true" /></span><h2>{a.label}</h2><p>{a.desc}</p></article>
          </div>)}
        </div></div>
      </section>
    </>
  );
}
