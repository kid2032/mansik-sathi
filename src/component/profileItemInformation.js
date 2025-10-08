import React from 'react'

export default function ProfileItemInformation(props) {
    const { icon, title, content } = props
    return (
        <div className="flex flex-row items-start gap-4">
            <div className="w-10 h-10 bg-tranparent rounded-full flex items-center justify-center text-black text-xl">
                {icon}
            </div>

            <div className="flex flex-col">
                <label className="text-gray-400 text-xs mb-1">{title} </label>
                <p className="text-black text-base font-medium">{ content&& Array.isArray(content) ?
                    <>
                    {content.join(', ').split('').map((d)=>{
                        return(
                            <span>{d}</span>
                        )
                    })}
                    </>:
                    <>
                    <span>{content}</span>
                    </>
                }
                </p>
            </div>
        </div>
    )
}
