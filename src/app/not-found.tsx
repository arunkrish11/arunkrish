import React from 'react'

function page() {
  return (
     <div className='flex flex-col h-screen items-center justify-center'>
      <h1 className='font-bold text-6xl'>404</h1>
      <p>This page does not exist</p>
      <a href="/">Go back home</a>
    </div>
)
}

export default page