import React from 'react'
import Card from './components/Card'
const App = () => {
  return (
    <div className='parent'>
      <Card user='Anish kumar' age={22} img='https://images.unsplash.com/photo-1774189033887-b81d5c6442d9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1Nnx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='Prince kumar' age={20} img='https://plus.unsplash.com/premium_photo-1774026824616-42d56bb536b3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNnx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='Piyush kumar' age={18} img='https://images.unsplash.com/photo-1772339164169-4391cd6f0096?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxOHx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='Ayush kumar' age={4} img='https://plus.unsplash.com/premium_photo-1670787505459-5ec84cc48762?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D'/>
    </div>
  )
}

export default App
