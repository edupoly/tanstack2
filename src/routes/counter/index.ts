import Counter from '@/components/Counter'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/counter/')({
  component: Counter,
})

