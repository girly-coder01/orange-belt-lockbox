import React, { useState } from 'react';
import { SiStellar } from 'react-icons/si';
import { FiLock, FiUnlock, FiArrowDownCircle, FiArrowUpCircle, FiShield, FiZap, FiClock } from 'react-icons/fi';
import WalletConnect from './components/WalletConnect';
import VaultDashboard from './components/VaultDashboard';
import DepositForm from './components/DepositForm';
import WithdrawPanel from './components/WithdrawPanel';
import EventFeed from './components/EventFeed';
import { WalletProvider, useWallet } from './hooks/useWallet';
import { useVault } from './hooks/useVault';
import { formatXLM, timeUntil } from './utils/helpers';

const AppContent: React.FC = () => {
  const { wallet } = useWallet();
  const { vaultInfo, userVault, isLocked, refetch } = useVault(wallet?.publicKey || null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => {
    refetch();
    setRefreshKey((k) => k + 1);
  };

  const tvl = vaultInfo ? formatXLM(vaultInfo.totalDeposited) : '—';
  const yourBalance = userVault ? formatXLM(userVault.balance) : '0.00';

  return (
    <div className="app-shell">
      {/* ─── Navbar ─────────────────────────────── */}
      <header className="nav">
        <div className="nav-inner">
          <a className="brand" href="/">
            <span className="brand-mark"><FiLock size={19} /></span>
            <span className="brand-name">Lockbox</span>
            <span className="brand-badge">Testnet</span>
          </a>
          <WalletConnect />
        </div>
      </header>

      {/* ─── Hero ───────────────────────────────── */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <SiStellar size={15} /> Token vault on Stellar Soroban
            </span>
            <h1 className="hero-title">
              Lock your assets.<br /><span className="grad">Withdraw on your terms.</span>
            </h1>
            <p className="hero-sub">
              Deposit XLM into a personal on-chain vault, set an optional
              timelock, and withdraw whenever you're ready — fully non-custodial,
              every action verifiable on-chain.
            </p>
            <div className="hero-actions">
              <a href="#deposit" className="btn btn-lg">
                <FiArrowDownCircle size={18} /> Deposit
              </a>
              <a href="#withdraw" className="btn btn-ghost btn-lg">
                <FiArrowUpCircle size={18} /> Withdraw
              </a>
            </div>
            <div className="hero-trust">
              <span><FiShield size={15} /> Non-custodial</span>
              <span><FiClock size={15} /> Timelock protection</span>
              <span><FiZap size={15} /> Live events</span>
            </div>
          </div>

          <div className="hero-vault-card">
            <div className={`vault-emblem ${isLocked ? 'is-locked' : ''}`}>
              {isLocked ? <FiLock size={40} /> : <FiUnlock size={40} />}
            </div>
            <div className="hero-vault-balance">
              <span className="hvb-amount">{yourBalance}</span>
              <span className="hvb-unit">XLM in your vault</span>
            </div>
            <div className="hero-vault-meta">
              <div className="hvm-item">
                <span className="hvm-label">Total Value Locked</span>
                <span className="hvm-value">{tvl} XLM</span>
              </div>
              <div className="hvm-item">
                <span className="hvm-label">Lock status</span>
                <span className={`hvm-value ${isLocked ? 'amber' : ''}`}>
                  {wallet ? (isLocked ? `Locked · ${timeUntil(userVault!.timelock)}` : 'Unlocked') : '—'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Action band ────────────────────────── */}
      <main className="product">
        <div className="action-band">
          <div id="deposit" className="card action-card">
            <DepositForm onSuccess={refresh} />
          </div>
          <div id="withdraw" className="card action-card">
            <WithdrawPanel onSuccess={refresh} />
          </div>
        </div>

        {/* ─── Overview + activity ──────────────── */}
        <div className="overview-grid">
          <div className="card" key={`vault-${refreshKey}`}>
            <VaultDashboard />
          </div>
          <div className="card">
            <EventFeed />
          </div>
        </div>
      </main>

      {/* ─── Footer ─────────────────────────────── */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="brand">
            <span className="brand-mark"><FiLock size={15} /></span>
            <span className="brand-name sm">Lockbox</span>
          </div>
          <span className="footer-note">Built on Stellar Soroban · Testnet · Non-custodial token vault</span>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <WalletProvider>
      <AppContent />
    </WalletProvider>
  );
}

export default App;
