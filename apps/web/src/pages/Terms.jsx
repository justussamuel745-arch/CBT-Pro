import LegalPage from '@/components/legal/LegalPage'
import { terms } from '@lib/data/legal/terms'

export default function Terms() {
  return <LegalPage {...terms} />
}