import React, { useContext } from 'react'
import ThemeContext from '../useContext/createContext'

export default function Appointment() {
    const Department=[
        {
          "title": "Psychiatry",
          "image": "https://cdn-icons-png.flaticon.com/512/4149/4149670.png"
        },
        {
          "title": "Psychology",
          "image": "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        },
        {
          "title": "Counseling & Psychotherapy",
          "image": "https://cdn-icons-png.flaticon.com/512/4320/4320337.png"
        },
        {
          "title": "Neurology",
          "image": "https://cdn-icons-png.flaticon.com/512/2750/2750767.png"
        },
        {
          "title": "Addiction Medicine",
          "image": "https://cdn-icons-png.flaticon.com/512/2972/2972185.png"
        },
        {
          "title": "Child & Adolescent Psychiatry",
          "image": "https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
        },
        {
          "title": "Geriatric Psychiatry",
          "image": "https://cdn-icons-png.flaticon.com/512/921/921073.png"
        },
        {
          "title": "Behavioral Medicine",
          "image": "https://cdn-icons-png.flaticon.com/512/1995/1995574.png"
        },
        {
          "title": "Psychosomatic Medicine",
          "image": "https://cdn-icons-png.flaticon.com/512/3643/3643043.png"
        },
        {
          "title": "Sleep Medicine",
          "image": "https://cdn-icons-png.flaticon.com/512/869/869869.png"
        },
        {
          "title": "Rehabilitation",
          "image": "https://cdn-icons-png.flaticon.com/512/3063/3063309.png"
        },
        {
          "title": "Stress Management",
          "image": "https://cdn-icons-png.flaticon.com/512/4320/4320330.png"
        },
        {
          "title": "Emergency Psychiatry",
          "image": "https://cdn-icons-png.flaticon.com/512/2966/2966327.png"
        },
        {
          "title": "Community Mental Health",
          "image": "https://cdn-icons-png.flaticon.com/512/2991/2991106.png"
        }
      ]
      
    const { minimize, lowPc } = useContext(ThemeContext)

    return (
        <div className={`  mt-20    rounded-none relative z-0  overflow-x-hidden ${lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`}`}>
            <div className="flex justify-center items-start p-10">
                <div className="flex flex-col gap-10">
                    <div className="grid gap-10 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                        {Department.map((data,_) => {
                            return (
                                <div>
                                    <a
                                        className="w-full bg-white p-6 rounded-md flex space-x-8 items-center hover:shadow-lg hover:cursor-pointer hover:-translate-y-2 transition ease-in-out duration-200 h-[100px] md:w-[400px]"
                                        href="/user/appointment/physcology"
                                    >
                                        <img
                                            alt={data.title}
                                            loading="lazy"
                                            width={60}
                                            height={10}
                                            decoding="async"
                                            data-nimg={1}
                                            src={data.image}
                                            style={{ color: "transparent" }}
                                        />

                                        <p className="text-[#7d7d7d] line-clamp-3">{data.title}</p>
                                    </a>
                                </div>

                            )
                        })}
                    </div>
                </div>
            </div>

        </div>
    )
}
