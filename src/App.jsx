
import { Suspense } from 'react'
import Countries from '../components/countries/Countries/Countries'
import './App.css'

const countriesaPromise = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json())
function App() {

  return (
    <>
      <Suspense fallback={<p>Countries are loading</p>}>
        <Countries countriesaPromise={countriesaPromise}></Countries>
      </Suspense>
    </>
  )
}

export default App
