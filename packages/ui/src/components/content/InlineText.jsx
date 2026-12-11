/* Renders a string with light inline marks: **bold** and *italic*.
   Used for static content (novel notes) so no raw HTML is needed. */
const MARKS = /(\*\*[^*]+\*\*|\*[^*]+\*)/g

export function InlineText({ text }) {
  const parts = String(text ?? '').split(MARKS).filter(Boolean)

  return (
    <>
      {parts.map((part, i) => {
        if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i}>{part.slice(2, -2)}</strong>
        }
        if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
          return <em key={i}>{part.slice(1, -1)}</em>
        }
        return part
      })}
    </>
  )
}
