import { Suspense } from 'react'
import Crud from './crud'

export default function Home() {
  return (
    <main>
      <Suspense fallback={<p>Loading...</p>}>
        <Crud />
      </Suspense>
    </main>
  )
}
