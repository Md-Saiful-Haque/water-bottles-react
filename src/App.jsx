
import { Suspense } from 'react'
import './App.css'
import Bottles from './compoments/Bottles/Bottles'

const bottlePromise = fetch('./bottles.json').then(res => res.json())

function App() {

  return (
    <>
      <h1>Buy Awesome Water Bottles</h1>

      <Suspense fallback={<p>Water Bottles are loading....</p>}>
        <Bottles bottlePromise={bottlePromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
