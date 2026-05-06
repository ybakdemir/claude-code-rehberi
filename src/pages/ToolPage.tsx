import { useParams } from 'react-router-dom'

export default function ToolPage() {
  const { slug } = useParams()
  return (
    <div className="text-gray-700 dark:text-gray-300">
      Araç: {slug} — yapım aşamasında
    </div>
  )
}
