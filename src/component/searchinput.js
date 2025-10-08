import React from 'react'

export default function searchinput(props) {

    return (
        <div className='flex h-9 flex-row border-2 w-72 text-base  border-b-gray-300 rounded-xl'>
            <IoSearch className='text-base font-normal boder-none w-8 border-r-2 h-full  text-gray-300' />
            <input type='text' className=' font-normal w-full  rounded-xl rounded-l-none  focus:outline-none p-2 focus:text-gray-500  text-gray-300 h-full' placeholder='Search' value={state.search} onChange={(e) => dispatch({ type: "handleSearchChange", nextvalue: e.target.value })} />
        </div>

    )
}
