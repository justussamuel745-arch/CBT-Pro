import { SmartLink } from '@cbtpro/ui';
import { appUrl } from '@cbtpro/data';
import { Reveal } from '@/components/common/Reveal';

export function CTACard({ subject, buttons }) {
  return (
    <section className="home-section container">
      <Reveal className="cta">
        <h2>Start practicing { subject } past questions today</h2>
        <p>Create a free account to save your scores, track your progress and unlock the full CBT simulator.</p>
        <div className="cta-actions">
          <SmartLink to={appUrl('/auth')} className="btn btn-hero">Create Free Account</SmartLink>
          {
            buttons.map(btn => 
              (
                <a href={btn.link} className="btn btn-hero cta-ghost">{ btn.text }</a>
              )
            )
          }
        </div>
      </Reveal>
    </section>
  )
}
