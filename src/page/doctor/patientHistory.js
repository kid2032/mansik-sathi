import React, { useContext, useState } from 'react'
import ThemeContext from '../../useContext/createContext'
import { MdDone } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import AddAppointmentModel from '../../ifneedhelp/util/sidebar-menu/addAppointmentModel';
import PatientFormModal from '../../ifneedhelp/util/sidebar-menu/addPatientModal';

export default function DoctorPatient() {
    const { minimize, lowPc } = useContext(ThemeContext)
   
    

    const [showModal, setShowModal] = useState(false)

    return (
        <div className={`  mt-20 px-6 rounded-none relative z-0 grid  overflow-x-hidden ${lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`}`} >

            <section id="appointments" className="content-section block ">
                <div className="doctor-header flex bg-[#2d2d2d] justify-between items-center mb-5 bg-secondary p-4 rounded-lg shadow-md">
                    <h1 className='m-0 text-2xl font-bold text-white'>Patients</h1>
                    <div className="doctor-header-actions flex gap-3">

                        <button onClick={() => {  setShowModal(true); }} className="btn btn-primary  inline-flex     duration-200  bg-blue-500 items-center justify-center py-2 px-5 text-sm font-medium rounded-md bg-doctor-primary text-white border-none transition-all ease-in-out gap-2 cursor-pointer">
                            Add New Patient
                        </button>
                    </div>
                </div>

                {(showModal) && (
                    <PatientFormModal
                   
                    modal={showModal}
                        setModal={setShowModal}
                    />
                )}


                <div className="doctor-card bg-[#2d2d2d] rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5 mb-5">
                    <div className="doctor-card-header flex justify-between items-center mb-3 pb-3 border-b border-[#333333]">
                        <h2 className="doctor-card-title m-0 text-lg font-bold text-[#ffffff] flex items-center">
                            All Patient
                        </h2>


                    </div>
                    <div className="appointment-list mt-4 scroll-mt-5">
                        {Array.from({ length: 10 }).map((_, i) => {
                            return (
                                <div className="patient-card bg-[#2c3036] rounded-lg p-5 border border-[#3a3d42] mb-4">
                                    <div className="patient-header flex items-center gap-4 mb-4">
                                        <img
                                            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                            alt="Patient Avatar"
                                            className="patient-avatar w-[50px] h-[50px] rounded-full object-cover"
                                        />
                                        <div className="patient-info">
                                            <h3 className='m-0 text-white text-[18px]'>John Smith</h3>
                                            <p className='mt-1 mb-0 text-gray-400'>ID: PT-10045</p>
                                        </div>
                                    </div>
                                    <div className="patient-details m-[15px 0]">
                                        <div className="patient-detail flex justify-between mb-2">
                                            <span className="patient-detail-label text-gray-400">Age/Gender:</span>
                                            <span className="patient-detail-value text-gray-400 font-medium">45/M</span>
                                        </div>
                                        <div className="patient-detail flex justify-between mb-2">
                                            <span className="patient-detail-label text-gray-400">Last Visit:</span>
                                            <span className="patient-detail-value text-gray-400 font-medium">Apr 10, 2025</span>
                                        </div>
                                        
                                    </div>
                                    <div className="patient-actions flex gap-2 mt-4">
                                        <button className="patient-action-btn px-4 py-2 rounded bg-[#252a30] text-[#26c6bd] border-none cursor-pointer transition-all duration-200 ease-in-out">View Profile</button>
                                        {/* <button className="patient-action-btn px-4 py-2 rounded bg-[#252a30] text-[#26c6bd] border-none cursor-pointer transition-all duration-200 ease-in-out">Records</button> */}
                                    </div>
                                </div>

                            )
                        })}


                    </div>
                </div>

            </section>

        </div>
    )
}
