import {useEffect, useState} from 'react'
// import { data } from 'react-router-dom'

function Github() {
  const [data , setdata] =useState(null)
    useEffect(() => {
      fetch('https://api.github.com/users/kashishraheja001')
      .then((followers)=>{console.log(followers)})

    }, [])
    
  return (
    <div>
        <h1>github followers : </h1>
    </div>
  )
}

export default Github