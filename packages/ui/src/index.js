/* Public API of @cbtpro/ui, grouped by function. */

// layout
export { Menu } from './components/layout/Menu'
export { ThemeToggle } from './components/layout/ThemeToggle'

// navigation
export { SmartLink } from './components/navigation/SmartLink'

// content
export { MarkdownContent } from './components/content/MarkdownContent'
export { QuestionImage } from './components/content/QuestionImage'
export { InlineText } from './components/content/InlineText'

// syllabus pages (data comes from '@cbtpro/data/syllabus')
export { SyllabusTemplate } from './components/syllabus/SyllabusTemplate'
export { SyllabusList } from './components/syllabus/SyllabusList'
export { SyllabusNotice } from './components/syllabus/SyllabusNotice'

// novel study pages (data comes from '@cbtpro/data/novels')
export { NovelTemplate } from './components/novel/NovelTemplate'

// feedback
export { Loading } from './components/feedback/Loading'
export { Invalid } from './components/feedback/Invalid'

// icons
export { Ic } from './components/icons/Icons'

// hooks
export { useAutoThemeColor } from './hooks/useAutoThemeColor'
