import Counter from '@/components/Counter'
import { createFileRoute } from '@tanstack/react-router'
import {
  Zap,
  Server,
  Route as RouteIcon,
  Shield,
  Waves,
  Sparkles,
} from 'lucide-react'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div className="">
      <h1>Hello</h1>
      <Counter></Counter>
    </div>
  )
}
