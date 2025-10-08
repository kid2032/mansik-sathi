import React from 'react'

export default function Modal(props) {
    const { height, width, modal, setModal } = props
    return (
        <div style={{ display: modal ? "block" : "none" }} className='bg-black bg-opacity-50 inset-0  fixed w-full h-full top-0 left-0 z-50'>
            <div style={{ height: height, width: width }} className='bg-white transition-all transition-discrete rounded-2xl border-none w-180 h-auto max-h-[660px] min-h-[500px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 '>
                <div>
                    <button onClick={() => setModal(!modal)} className='rounded-full w-8 h-8 text-center   text-bold text-sm text-white border-none absolute top-2 right-2 bg-black font-bold'>X</button>
                </div>
                <div className='p-10' style={{height:"inherit"}}>
           

                    <div className='overflow-y-auto flex-col max-h-[400px] overflow-x-hidden h-full' >
                        {props.children}
                    </div>
             
                </div>
            </div>
        </div>
    )
}
