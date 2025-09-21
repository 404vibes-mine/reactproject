import { useState } from 'react'
import Card from './Components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='flex flex-wrap gap-3 justify-center mt-15 mb-10 '>
      <Card/>
      {/* <Card/>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      <Card/> */}

    </div>
    </>
  )
}

export default App
