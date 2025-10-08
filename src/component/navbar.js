import React, { useContext, useEffect, useReducer, useState } from 'react'
import { IoSearch } from "react-icons/io5";
import { MdNotificationsNone } from "react-icons/md";
import logo from "../assets/image/logo512.png"

import ThemeContext from '../useContext/createContext';
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

export default function Navbar() {

  const [scrollingDown, setScrollingDown] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [atTop, setAtTop] = useState(true);
  const [lessNav, setlessNav] = useState(false);
  const { state, dispatch, minimize, setminimize, MinimizeSidebar,lowPc, setlowPc } = useContext(ThemeContext)
  const handleScroll = () => {
    const currentScrollY = window.scrollY;
    setAtTop(currentScrollY === 0);

    if (currentScrollY > lastScrollY) {
      setScrollingDown(true);
    } else if (atTop) {
      setScrollingDown(false);
    }


    setLastScrollY(currentScrollY);
  };
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);


    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  useEffect(() => {
    console.log("Window width:", window.innerWidth, "lowPc:", lowPc);
  }, [lowPc, window.innerWidth]);


  return (
    <>
      {lowPc ?
        <>
          <div className={` px-1 ${scrollingDown && !atTop && 'shadow-md'}   rounded-none z-10 bg-white  fixed top-0 left-0 w-full `}>
            <div className={`flex py-2  flex-row justify-between h-[70px]  ${atTop && 'border-b-gray-300  border-b-2'} `}>
              <span className='bg-transparent content-center rounded-lg p-2 '>

                        <MdOutlineKeyboardArrowRight onClick={MinimizeSidebar} className='border border-[1px] border-[#7f8081e6] p-1 font-semibold rounded-lg text-[22px]' />
              </span>


              <div className=' content-center'>
                <div className='flex flex-row items-center'>
                  <div className='w-auto h-full content-center rounded-full mx-3  hover:bg-black/10 cursor-pointer ' >
                    <MdNotificationsNone className='text-gray-700 border-none font-light text-4xl' />

                  </div>
                  <div className='flex flex-row gap-2 mx-3'>
                    <div className='w-11 content-center '>
                      <img src={logo} alt='logo' className='w-auto h-auto rounded-full ' />
                    </div>
                    <div className='flex content-center flex-col gap-0 '>
                      <p className='text-black font-bold text-[0.865rem]'>Sabrina Gomez</p>
                      <span className=' text-gray-300 text-[0.865rem] font-normal'>Super Admin</span>

                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </>
        :
        <div className={`${minimize ? 'ml-24' : 'ml-64'} px-6 ${scrollingDown && !atTop && 'shadow-md'} rounded-none z-10 bg-white  fixed top-0 left-0 ${minimize ? 'w-[calc(100vw-6rem)]' : 'w-[calc(100vw-16rem)]'} `}>
          <div className={`flex py-2  flex-row justify-end h-[70px]  ${atTop && 'border-b-gray-300  border-b-2'} `}>
            {/* <div className='flex-1 content-center'>
              <div className='flex h-9 flex-row border-2 w-72 text-base  border-b-gray-300 rounded-xl'>
                <IoSearch className='text-base font-normal boder-none w-8 border-r-2 h-full  text-gray-300' />
                <input type='text' className=' font-normal w-full  rounded-xl rounded-l-none  focus:outline-none p-2 focus:text-gray-500  text-gray-300 h-full' placeholder='Search' value={state.search} onChange={(e) => dispatch({ type: "handleSearchChange", nextvalue: e.target.value })} />
              </div>
            </div> */}
            <div className=' content-center'>
              <div className='flex flex-row items-center'>
                <div className='w-auto h-full content-center rounded-full mx-3  hover:bg-black/10 cursor-pointer ' >
                  <MdNotificationsNone className='text-gray-700 border-none font-light text-4xl' />

                </div>
                <div className='flex flex-row gap-2 mx-3'>
                  <div className='w-11 content-center '>
                    <img src={logo} alt='logo' className='w-auto h-auto rounded-full ' />
                  </div>
                  <div className='flex content-center flex-col gap-0 '>
                    <p className='text-black font-bold text-[0.865rem]'>Sabrina Gomez</p>
                    <span className=' text-gray-300 text-[0.865rem] font-normal'>Super Admin</span>

                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      }
    </>
  )
}
