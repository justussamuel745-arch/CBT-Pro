import LegalPage from '@/components/legal/LegalPage'
import { disclaimer } from '@lib/data/legal/disclaimer'

export default function Disclaimer() {
  return <LegalPage {...disclaimer} />
}
