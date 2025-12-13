import Counter from '@/components/Counter'
import { createFileRoute } from '@tanstack/react-router'
import {QueryClient,QueryClientProvider,useQuery} from '@tanstack/react-query'
import Products from '@/components/Products';
export const Route = createFileRoute('/')({ component: App })
const queryClient = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
    <div className="">
      <h1>Hello</h1>
      <Products></Products>
      {/* <Counter></Counter> */}
    </div>
    </QueryClientProvider>
  )
}
