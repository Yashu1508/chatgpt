import React, { useContext } from 'react'
import Sidebar from './components/sidebar/Sidebar'
import ChatSection from './components/chatsection/ChatSection'
import Separation from './components/separation/Separation'
import { dataContext } from './context/UserContext'

const App = () => {
  // let data = useContext(dataContext)
  // console.log(data);
  
  return (
    <>
      <Sidebar />
      <Separation />
      <ChatSection />
    </>
  );
}

export default App
