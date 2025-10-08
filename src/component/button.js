import React from 'react'

export default function Button(props) {
    const { name, functionnow, style } = props;
    return (
        <>
            <button style={style} className='basis-xs font-lg rounded-2xl text-center m-2 bg-blue-500/100 text-white font-sans font-medium text-xl  w-[150px] h-[2.5rem] hover:bg-blue-500/90 focus:outline-2 border-none' onClick={functionnow}>{name}</button>
        </>
    )
}
