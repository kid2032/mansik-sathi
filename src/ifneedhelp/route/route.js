import React, { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Hospitalroute from './hospitalroute';
import Login from '../page/login';
import Register from '../page/register';
import Tutuk from '../page/tutuk';
import Codehome from '../company2/codehome';
import Codebaseroute from './codebaseroute';


export default function RouteA() {
  return (
    <>
      
      <Routes>
        <Route path='/*' element={<Hospitalroute/>} />
         <Route path='login' element={<Login />} />
         <Route path='register' element={<Register />} />
         <Route path='tutuk' element={<Tutuk />} />
         <Route path='/codebase/*' element={<Codebaseroute />} />

      </Routes>




    </>
  )
}
