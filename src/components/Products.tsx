import { useQuery } from '@tanstack/react-query'
import React from 'react'

function Products() {
    const {isLoading,error,data} = useQuery({
      queryKey:['abcd'],
      queryFn:()=>fetch("https://dummyjson.com/products").then(res=>res.json())
    })
  return (
    <div>
      <h1>Products</h1>
      {JSON.stringify(isLoading)}
      {JSON.stringify(data)}
    </div>
  )
}

export default Products