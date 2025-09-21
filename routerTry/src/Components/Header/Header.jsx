import React from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <div className='text-2xl flex flex-row gap-4 py-3 capitalize '>
        <div className='flex justify-center w-full '>

            <ul className='flex gap-4  shadow py-5 px-8 rounded-md  drop-shadow-5xl'>
                
                <li>
                    <NavLink
                        to="/"
                        className={({isActive})=>
                            `  ${isActive ? "text-orange-700" : "text-gray-700"} px-3 hover:text-orange-700 `
                        
                    }>
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="about"
                        className={({isActive})=>
                            `  ${isActive ? "text-orange-700" : "text-gray-700"} px-3 hover:text-orange-700 `
                        
                    }>
                        About
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/contact"
                        className={({isActive})=>(
                            ` ${isActive ? "text-orange-700" : "text-gray-700"} py-2 px-3  hover:text-orange-700`
                        )
                    }
                        >
                    contact
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/github"
                        className={({isActive})=>(
                            `${isActive ? "text-orange-700" : "text-gray-700"} py-2 px-3  hover:text-orange-700 `
                        )
                    }
                        >
                    github
                    </NavLink>
                </li>
            </ul>
        </div>

    </div>
  )
}

export default Header