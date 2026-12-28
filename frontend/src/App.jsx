import React from 'react'
import { Navigate } from 'react-router-dom'
import { Routes, Route } from "react-router-dom"
import SignupPage from './pages/auth/SignupPage'
import HomePage from './pages/home/HomePage'
import LoginPage from './pages/auth/LoginPage'
import Sidebar from './components/common/Sidebar'
import Notification from './pages/notification/Notification'
import Profile from './pages/profile/Profile'
import Rightbar from './components/common/Rightbar'
import { Toaster } from 'react-hot-toast'
import { useQuery } from '@tanstack/react-query'
import { baseUrl } from './constant/url'
import { Oval } from 'react-loader-spinner'

function App() {
  const { data: authUser, isLoading } = useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      try {
        const res = await fetch(`${baseUrl}/api/auth/getMe`, {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
        })
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Something went wrong")
        }
        console.log("Auth User :", data)
        return data
      } catch (error) {
        console.log(error)
        throw error
      }
    },
    retry: false
  })

  if (isLoading) {
    return (
      <div className='flex justify-center items-center h-screen'>
        <Oval
          visible={true}
          height="80"
          width="80"
          color="#fff"
          secondaryColor='#fff'
          ariaLabel="oval-loading"
          strokeWidth={4}
        />
      </div>
    )
  }
  return (
    <div>
      <Toaster position="top-right" />
      <div className='flex  max-w-[1500px] w-[90%] mx-auto'>
        {authUser && <Sidebar />}
        <Routes>
          <Route path="/" element={authUser ? <HomePage /> : <Navigate to="/login" />} />
          <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
          <Route path="/signup" element={!authUser ? <SignupPage /> : <Navigate to="/" />} />
          <Route path="/notification" element={authUser ? <Notification /> : <Navigate to="/login" />} />
          <Route path="/profile/:username" element={authUser ? <Profile /> : <Navigate to="/login" />} />
        </Routes>
        {authUser && <Rightbar />}
      </div>
    </div>
  )
}

export default App
