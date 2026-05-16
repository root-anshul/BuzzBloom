import React from 'react'
import './globals.css'
import { Routes , Route } from 'react-router-dom'
import SigninForm from './_auth/form/SigninFrom'
import {Home } from './_root/pages'
import SignupForm from './_auth/form/SignupForm'
import AuthLayout from './_auth/AuthLayout'
import RootLayout from './_root/RootLayout'
const App = () => {
  return (
    <div>
      <main>
      
      <Routes>
      {/* Public routes */}
      <Route element={<AuthLayout />}>
        <Route path = "/sign-in" element={<SigninForm />} />
        <Route path = "/sign-up" element={<SignupForm />} />
      </Route>

      {/* private routes */}
      <Route element={<RootLayout />}>
        <Route index element= {<Home />} />
      </Route>
      </Routes>
     
      </main>
    </div>
  )
}

export default App