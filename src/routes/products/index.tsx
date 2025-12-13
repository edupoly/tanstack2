import Products from '@/components/Products'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/products/')({
    loader: ({ context: { queryClient } }) => {
    return queryClient.ensureQueryData(productsQueryOptions)
  },
  component: Products,
})
