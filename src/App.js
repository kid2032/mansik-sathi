
import { useReducer, useState } from 'react';
import './App.css';
import Button from './component/button';
import './index.css';
import Modal from './component/modal';
import RouteA from './route/route';
import { ToastContainer } from 'react-toastify';


function App() {
  



  return (
    <>
     
   <div className='overflow-x-hidden'>
   <RouteA/>
 
    </div>
      
    </>
  );
}

export default App;
