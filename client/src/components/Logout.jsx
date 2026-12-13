// Small reusable control that ends the current authenticated session.
import React from 'react'
import {useAuth} from "../context/AuthContext"

const Logout = () => {
    const {logout} = useAuth()
  return (
    <>
        <div className='cursor-pointer text-red-400 ' onClick={()=>{
            logout();
        }}>
            Logout
        </div>
    </>
  )
}

export default Logout
