import { useParams } from 'react-router-dom'

export default function LevelPage() {
  const { level, slug } = useParams()
  return (
    <div className="text-gray-700 dark:text-gray-300">
      Seviye {level} / {slug} — yapım aşamasında
    </div>
  )
}
