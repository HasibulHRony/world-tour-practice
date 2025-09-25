
import { Suspense } from 'react'
import './App.css'
import Countries from './Components/Countries/Countries'


const fetchAllCountries = async () => {
  const allCountriesWorld = await fetch('https://openapi.programming-hero.com/api/all')
  return allCountriesWorld.json()
}

function App() {
  const allCountriesPromises = fetchAllCountries()

  return (
    <>
      <h1>All Countries in the world</h1>
      <Suspense fallback={<h1>Loading.....</h1>}>
        <Countries allCountriesPromises={allCountriesPromises}></Countries>
      </Suspense>

    </>
  )
}

export default App
