import React, { useContext } from 'react'
import ThemeContext from '../../useContext/createContext'

export default function Home() {
    const {  minimize,lowPc } = useContext(ThemeContext)

    return (
        <div className={` mt-20 px-6 rounded-none relative  ${lowPc?'w-100vw ml-0':`${minimize ?'w-[calc(100vw-6rem)] ml-24':'w-[calc(100vw-16rem)] ml-64'}`}`}>
            <div className='flex flex-col'>
                <div className='flex flex-row'>
                    <div className=' flex flex-col'>
                        <h2 className='text-black font-semibold text-2xl'>Welcome back, Sabrina!</h2>
                        <p className='text-gray-400 font-normal text-base'>There is the lastest update for the last 7 days, check now.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
