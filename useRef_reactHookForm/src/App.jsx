import React from 'react'
import Form from './components/Form'
import RHF from './components/RHF'

const App = () => {
  return (
    <div className='h-screen p-5 bg-gray-200 w-full'>
      <h1 className='mb-8'>Form</h1>
      {/* <Form/> */}
      <RHF/>
    </div>
  )
}

export default App