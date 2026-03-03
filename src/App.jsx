import { useState } from 'react'
import './App.css'
import { Footer } from './components/footer/Footer'
import { Header } from './components/header/Header'
import { Layout } from './components/layout/Layout'
import { Modal } from './components/modal/Modal'

function App() {

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Header /> 
      
      <Layout>
        <button onClick={() => setIsModalOpen(prev => !prev)} className='button-form'>
          Связаться со мной
        </button>
        {isModalOpen && <Modal handleClick={() => setIsModalOpen(prev => !prev)}/>}
      </Layout>  
      
      <Footer />

  </>
  )
}

export default App
