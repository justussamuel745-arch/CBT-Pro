import { useEffect } from 'react';
import { Link } from 'react-router';
import { SmartLink } from '@cbtpro/ui';
import { appUrl, LEGAL_LINKS } from '@cbtpro/data';
import './Footer.css'

export function Footer() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
  
    if (id) {
      document.getElementById(id)?.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }, []);
  
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-grid">
          <div>
            <h4>CBT Pro</h4>
            <p>Built by Top Scorers. Designed for Future Excellence.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <a href="/#home">Home</a>
            <a href="/#faq">FAQ</a>
            <a href="/about">About</a>
          </div>
          <div>
            <h4>Resources</h4>
            <Link to="">AI Tutor</Link>
            <SmartLink to={appUrl('/simulator')}>Mock Exam</SmartLink>
            <SmartLink to={appUrl('/study')}>Past Questions</SmartLink>
            <SmartLink to={appUrl('/syllabus')}>2027 Syllabus</SmartLink>
            <SmartLink to={appUrl('/novel/the-lekki-headmaster')}>The Lekki Headmaster</SmartLink>
          </div>
          <div>
            <h4>Support</h4>
            {
              LEGAL_LINKS.map(link => (
                <Link key={link.to} to={link.to}>{link.label}</Link>
              ))
            }
            <Link to="/help">Help Center</Link>
          </div>
        </div>
        <div className="footer-bottom">
          © 2027 CBT Pro. Independent practice platform. Not affiliated with JAMB.
        </div>
      </div>
    </footer>
  )
}
