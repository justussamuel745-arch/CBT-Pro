import { SmartLink } from '@cbtpro/ui';
import { siteUrl } from '@cbtpro/data';
import { useState, memo } from "react";
import { Link } from 'react-router';
import { Menu } from '@/components/layouts/Menu';
import { InstallAppBanner } from '@/components/layouts/InstallAppBanner';
import DashInstall from '@/components/layouts/DashInstall';
import { MonetagController } from '@cbtpro/ads';
import usePushNotifications from '@/hooks/usePushNotifications';
import { useNotifications } from '@/context/NotificationContext';
import { authStore } from '@/stores/authStore.js';
import { userStore } from '@/stores/userStore.js';
import { ACTIVATION_PRICE } from '@lib/config/app.js'
import { monetagConfig, zonesConfig } from '@lib/config/ads.config'
import "./Dashboard.css";

const DASHBOARD_CARDS = [
  {
    icon: "fa-book-open",
    title: "Study Mode",
    description: "Practice by subject and topic at your own pace, with no timer pressure.",
    to: "/study",
    color: "indigo",
  },
  {
    icon: "fa-file-pen",
    title: "Exam Mode",
    description: "Full timed CBT simulation that mirrors the real JAMB layout.",
    to: "/practice",
    color: "cyan",
  },
  {
    icon: "fa-list-check",
    title: "Syllabus",
    description: "Browse the official 2027 JAMB syllabus for all 26 subjects.",
    to: "/syllabus",
    color: "amber",
  },
  {
    icon: "fa-calendar-days",
    title: "Exam Planner",
    description: "Schedule personal mock exams, set target scores, and track your progress.",
    to: "/exam-planner",
    color: "violet",
  },
  {
    icon: "fa-bookmark",
    title: "Bookmarks",
    description: "Revisit the questions you saved for extra review.",
    to: "/bookmark",
    color: "rose",
  },
  {
    icon: "fa-clock-rotate-left",
    title: "Test History",
    description: "Look back through your past attempts and scores.",
    to: "/history",
    color: "teal",
  },
  {
    icon: "fa-layer-group",
    title: "Browse Past Questions",
    description: "Search and review thousands of free past exam questions by year, subject and topic.",
    to: siteUrl('/jamb-past-questions'),
    color: "green",
  }
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

const Avatar = memo(function Avatar({ userInfo }){
  const [imgExist, setImgExist] = useState(true)
  const initials = userInfo?.fullName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  
  return (
    <span className="dash-avatar">
      <img
        src={`${userInfo?.blob && URL.createObjectURL(userInfo.blob)}`}
        style={{
          width: '100%',
          borderRadius: '12px',
          display: `${!imgExist && !userInfo?.blob ? 'none' : 'inline'}`
        }}
        onError={() => setImgExist(false)}
      />
      {(!imgExist && !userInfo?.blob) && initials}
    </span>
  )
})

export default function Dashboard() {
  const isActivated = authStore(store => store.isActivated)
  const userInfo = userStore(store => store.userInfo)
  const { unreadCount } = useNotifications();
  const userName = userInfo?.fullName || '';
  const [menuOpen, setMenuOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const showBanner = !isActivated && !bannerDismissed;

  const firstName = userName?.split(" ")[0];

  usePushNotifications()
  

  return (
    <>
      <MonetagController zoneConfig={zonesConfig.dashboard} excludedRoutes={monetagConfig.excludedRoutes} />

      <div className="dash-page">
        {/* HEADER */}
        <header className="dash-header">
          <div className="dash-header-left">
            <button
              className="dash-menu-btn"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <i className="fa-solid fa-bars"></i>
            </button>
            <div className="dash-logo">CBT Pro</div>
          </div>
  
          <div className="dash-header-right">
            <DashInstall />
  
            <Link to="/notifications" className="dash-icon-btn" aria-label="Notifications">
              <i className="fa-regular fa-bell"></i>
              {
                unreadCount ? <span className="dash-badge">{ unreadCount }</span> : ''
              }
            </Link>
  
            <button className="dash-avatar-btn" aria-label="Account">
              <Avatar userInfo={userInfo} />
            </button>
          </div>
  
          <Menu menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
        </header>
  
        {/* MAIN */}
        <main className="dash-main">
          <div className="dash-container">
            {showBanner && (
              <div className="dash-banner">
                <button
                  className="dash-banner-close"
                  aria-label="Dismiss"
                  onClick={() => setBannerDismissed(true)}
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
                <div className="dash-banner-icon">
                  <i className="fa-solid fa-lock"></i>
                </div>
                <div className="dash-banner-text">
                  <strong>Complete Your Account Activation</strong>
                  <span>Your account is currently inactive. You can unlock our entire catalog of subjects, practice exam modes, and premium study tools for an annual subscription of ₦{ ACTIVATION_PRICE }.</span>
                </div>
                <Link to="/payment" className="dash-banner-btn">
                  Activate now <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>
            )}
  
            <div className="dash-greeting">
              <div className="dash-greeting-text">
                <span className="dash-greeting-eyebrow">
                  <i className="fa-solid fa-sun"></i> {getGreeting()}
                </span>
                <h1>Welcome back, {firstName} 👋</h1>
                <p>Explore something new today or continue your learning journey below.</p>
              </div>
              <div className="dash-greeting-icon">
                <i className="fa-solid fa-graduation-cap"></i>
              </div>
            </div>
  
            <div className="dash-grid">
              {DASHBOARD_CARDS.map((card) => (
                <SmartLink
                  key={card.title}
                  to={card.to}
                  className={`dash-card dash-card-${card.color}`}
                >
                  <div className="dash-card-icon">
                    <i className={`fa-solid ${card.icon}`}></i>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </SmartLink>
              ))}
            </div>
          </div>
        </main>
  
        <InstallAppBanner />
      </div>
    </>
  );
}
