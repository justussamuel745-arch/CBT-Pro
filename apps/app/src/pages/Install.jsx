import { Link } from 'react-router';
import { InstallAppCard } from '@/components/layouts/InstallAppBanner';
import { useInstallAction } from '@/hooks/useInstallAction';
import './Install.css';

/* Page the public site sends visitors to when they choose to install CBT Pro.
   It reuses the same install card (native prompt or step-by-step guide) as the dashboard. */
export default function Install() {
  const { isInstalled } = useInstallAction();

  return (
    <main className="install-page">
      <div className="install-page-inner">
        <Link to="/" className="install-page-logo">CBT Pro</Link>

        <h1>Install CBT Pro</h1>
        <p className="install-page-lead">
          Add CBT Pro to your device for one-tap access, offline practice and a full-screen exam experience.
        </p>

        {isInstalled ? (
          <p className="install-page-done">
            <i className="fa-solid fa-circle-check"></i> CBT Pro is already installed on this device.
          </p>
        ) : (
          <InstallAppCard />
        )}

        <Link to="/" className="install-page-skip">
          {isInstalled ? 'Open CBT Pro' : 'Not now, continue to CBT Pro'}
        </Link>
      </div>
    </main>
  );
}
