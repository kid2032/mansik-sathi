
import React, { useContext, useEffect, useState } from 'react'
import { IoSearch } from "react-icons/io5";
import ThemeContext from '../../useContext/createContext';
import DoctorItem from '../../component/doctorItem';
export default function Doctor() {

    const [loading, setLoading] = useState(false);
    const { state, dispatch, minimize, lowPc } = useContext(ThemeContext)
    const indexOfLastDoctor = state.currentPage * state.doctorsPerPage;
    const indexOfFirstDoctor = indexOfLastDoctor - state.doctorsPerPage;
    const currentDoctors = state.filteredDoctors.slice(indexOfFirstDoctor, indexOfLastDoctor);



    useEffect(() => {
        dispatch({ type: "searchDoctor" })
        dispatch({ type: "setPage", page: 1 });
    }, [state.doctorsearch])


    const handleScroll = () => {
        if (loading || !lowPc) return; 
        const bottom = window.innerHeight + document.documentElement.scrollTop === document.documentElement.offsetHeight;
        if (bottom) {
            loadMoreDoctors();
        }
    };

    const loadMoreDoctors = () => {
        setLoading(true);
        dispatch({ type: "setPage", page: state.currentPage + 1 });
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [loading, lowPc]);


    return (
        <div className={`  mt-20 px-6 rounded-none relative z-0  overflow-x-hidden ${lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`}`}>
            <div>
                <div className='flex flex-row gap-3'>
                    <select
                        className={`border border-gray-300 rounded p-2 ${lowPc && "w-24 text-xs" }`}
                        onChange={(e) => {
                            dispatch({ type: "categorizedDoctor", category: e.target.value })
                            dispatch({ type: "setPage", page: 1 });
                        }}
                    >
                        <option value="All">All</option>
                        <option value="Anesthesiologist">Anesthesiologist</option>
                        <option value="Audiology & Speech Language Therapy">Audiology & Speech Language Therapy</option>
                        <option value="Cardiologist">Cardiologist</option>
                        <option value="Cardiologist / Physician">Cardiologist / Physician</option>
                        <option value="Chest Physician">Chest Physician</option>
                        <option value="Consultant ENT Surgeon">Consultant ENT Surgeon</option>
                        <option value="Consultant Gastroenterologist and General Physician">Consultant Gastroenterologist and General Physician</option>
                        <option value="Consultant General Physician">Consultant General Physician</option>
                        <option value="Consultant Haematologist">Consultant Haematologist</option>
                        <option value="Consultant Neuro Physician & General Physician">Consultant Neuro Physician & General Physician</option>
                        <option value="Consultant Opthalmologist">Consultant Opthalmologist</option>
                        <option value="Consultant Psychiatrist">Consultant Psychiatrist</option>
                        <option value="Consultant Pulmonologist and General Physician">Consultant Pulmonologist and General Physician</option>
                        <option value="Critical Care Consultant">Critical Care Consultant</option>
                        <option value="Dermatologist & Venerologist">Dermatologist & Venerologist</option>
                        <option value="ENT ,Head and Neck Onco Surgeon">ENT ,Head and Neck Onco Surgeon</option>
                        <option value="ENT Surgeon">ENT Surgeon</option>
                        <option value="GI & Hepatopancreatobiliary Surgeon">GI & Hepatopancreatobiliary Surgeon</option>
                        <option value="GI, Hepatobiliary & Laparoscopic Surgeon">GI, Hepatobiliary & Laparoscopic Surgeon</option>
                        <option value="General Physician">General Physician</option>
                        <option value="General Physician and Diabetologist">General Physician and Diabetologist</option>
                        <option value="General Physician and Nephrologist">General Physician and Nephrologist</option>
                        <option value="General Surgeon">General Surgeon</option>
                        <option value="Gynecologist & Obstetrician">Gynecologist & Obstetrician</option>
                        <option value="MBBS, MD in Pediatrics (KU)">MBBS, MD in Pediatrics (KU)</option>
                        <option value="Nephrologist">Nephrologist</option>
                        <option value="Neurosurgeon">Neurosurgeon</option>
                        <option value="Oncologist">Oncologist</option>
                        <option value="Orthopedic, Trauma, Arthroscopy & Joint Replacement Surgeon">Orthopedic, Trauma, Arthroscopy & Joint Replacement Surgeon</option>
                        <option value="Pain Specialist">Pain Specialist</option>
                        <option value="Pediatric Surgeon">Pediatric Surgeon</option>
                        <option value="Physiotherapist">Physiotherapist</option>
                        <option value="Plastic & Reconstructive Surgeon">Plastic & Reconstructive Surgeon</option>
                        <option value="Psychiatrist">Psychiatrist</option>
                        <option value="Radiologist">Radiologist</option>
                        <option value="Senior Consultant Pediatrician">Senior Consultant Pediatrician</option>
                        <option value="Senior Consultant Pulmonologist">Senior Consultant Pulmonologist</option>
                        <option value="Senior Dietician">Senior Dietician</option>
                        <option value="Senior Gastroenterologist & Physician">Senior Gastroenterologist & Physician</option>
                        <option value="Senior Urologist and Kidney Transplant Surgeon">Senior Urologist and Kidney Transplant Surgeon</option>
                        <option value="Thoracic, Vascular, Breast & Thyroid Surgeon">Thoracic, Vascular, Breast & Thyroid Surgeon</option>
                        <option value="Urologist and Kidney Transplant Surgeon">Urologist and Kidney Transplant Surgeon</option>
                    </select>

                    <div className={`flex h-9 flex-row border-2 ${lowPc?'w-full':'w-72'} text-base  border-b-gray-300 rounded-xl`}>
                        <IoSearch className='text-base font-normal boder-none w-8 border-r-2 h-full  text-gray-300' />
                        <input type='text'
                            value={state.doctorsearch}
                            onChange={(e) => dispatch({ type: "handledoctorSearchChange", nextvalue: e.target.value })}
                            className=' font-normal w-full  rounded-xl rounded-l-none  focus:outline-none p-2 focus:text-gray-500  text-gray-300 h-full' placeholder='Search doctor name' />
                    </div>


                </div>
                <div className={`grid mt-6 grid-cols-[repeat(auto-fill,minmax(300px,1fr))] ${lowPc && 'justify-items-center'} `}>
                    {currentDoctors.map((i, index) => {
                        return (
                            <DoctorItem index={index} i={i} />
                        )
                    })}

                </div>
                <div className='flex flex-row justify-evenly'>
                    <div className="flex gap-2  mt-4 m-4">
                        {Array.from({ length: Math.ceil(state.filteredDoctors.length / state.doctorsPerPage) }, (_, index) => (
                            <button
                                key={index}
                                onClick={() => dispatch({ type: "setPage", page: index + 1 })}
                                className={`px-3 py-1 w-14 h-10 border rounded ${state.currentPage === index + 1 ? 'bg-blue-500 text-white' : 'bg-white text-black'}`}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    )
}
