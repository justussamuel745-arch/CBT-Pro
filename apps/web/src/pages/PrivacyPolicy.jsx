import LegalPage from '@/components/legal/LegalPage'
import { privacy } from '@lib/data/legal/privacy'

export default function PrivacyPolicy() {
  return <LegalPage {...privacy} />
}
