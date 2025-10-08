import React, { useContext, useState } from 'react'
import ThemeContext from '../../useContext/createContext'
import { MdDone } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { ImCross } from "react-icons/im";
import { MdOutlineDone } from "react-icons/md";
import AddAppointmentModel from '../../ifneedhelp/util/sidebar-menu/addAppointmentModel';
import PatientFormModal from '../../ifneedhelp/util/sidebar-menu/addPatientModal';
import ApproveAppointmentModel from '../../ifneedhelp/util/sidebar-menu/approvePatientModal';

export default function DoctorApprovePatient() {
    const { minimize, lowPc } = useContext(ThemeContext)



    const [showModal, setShowModal] = useState(false)

    return (
        <div className={`  mt-20 px-6 rounded-none relative z-0 grid  overflow-x-hidden ${lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`}`} >

            <section id="appointments" className="content-section block ">
                <div className="doctor-header flex bg-[#2d2d2d] justify-between items-center mb-5 bg-secondary p-4 rounded-lg shadow-md">
                    <h1 className='m-0 text-2xl font-bold text-white'>Approval Request</h1>

                </div>

                {(showModal) && (
                    <ApproveAppointmentModel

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
                        {Array.from({ length: 5 }).map((_, i) => {
                            return (
                                <div key={i} className="appointment-item flex items-center py-3 border-b border-[#333333]">
                                    <div className="appointment-patient flex-1 flex items-center gap-2.5">
                                        <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className='w-10 h-10 rounded-full object-cover' alt="Patient Avatar" />
                                        <div className="appointment-patient-info">
                                            <h4 className='m-0 text-base text-[#ffffff]'>John Smith</h4>
                                            <p className="mt-0 mb-0 text-sm text-[#b0b0b0]">
                                                Description: Request for appointment due to severe anxiety. Patient reports frequent panic attacks and is seeking immediate consultation for management and therapy.
                                            </p>     
                                       </div>
                                    </div>
                                    <div className="appointment-actions flex space-x-2 ml-4">
                                        <button className="appointment-action-btn w-8 h-8 rounded bg-red-500  flex items-center justify-center border-white border-none  text-white border-1 cursor-pointer transition-all duration-200 ease-in-out">
                                            <ImCross />
                                        </button>
                                        <button onClick={()=>setShowModal(true)} className="appointment-action-btn w-8 h-8 rounded bg-green-400 flex items-center justify-center border-white border-none  text-white border-1 cursor-pointer transition-all duration-200 ease-in-out">
                                            <MdOutlineDone />
                                        </button>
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
