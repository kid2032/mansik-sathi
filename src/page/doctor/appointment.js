import React, { useContext, useState } from 'react'
import ThemeContext from '../../useContext/createContext'
import { MdDone } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import AddAppointmentModel from '../../ifneedhelp/util/sidebar-menu/addAppointmentModel';

export default function DoctorAppointment() {
  const { minimize, lowPc } = useContext(ThemeContext)
  const [ViewAll, setViewAll] = useState(false)
  const [currentAppointment, setCurrentAppointment] = useState(null);

  const [showModal, setShowModal] = useState(false)

  return (
    <div className={`  mt-20 px-6 rounded-none relative z-0 grid  overflow-x-hidden ${lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`}`} >

      <section id="appointments" className="content-section block ">
        <div className="doctor-header flex bg-[#2d2d2d] justify-between items-center mb-5 bg-secondary p-4 rounded-lg shadow-md">
          <h1 className='m-0 text-2xl text-white'>Appointments</h1>
          <div className="doctor-header-actions flex gap-3">
            {/* <div className="doctor-search relative w-72 bg-white md:w-48 mr-12">
             
              <input type="text" className='bg-[#2d2d2d] border border-[#333333] text-[#ffffff] py-2 px-4 pl-10 rounded-[4px]' placeholder="Search appointments..." />
            </div> */}
            <button onClick={() => { setCurrentAppointment(null); setShowModal(true);}} className="btn btn-primary  inline-flex     duration-200  bg-blue-500 items-center justify-center py-2 px-5 text-sm font-medium rounded-md bg-doctor-primary text-white border-none transition-all ease-in-out gap-2 cursor-pointer">
              New Appointment
            </button>
          </div>
        </div>
        
        { (showModal ) && (
          <AddAppointmentModel
              setdata={setCurrentAppointment}
            data={currentAppointment}
            modal={showModal}
            setmodel={setShowModal}
          />
        )}

        {ViewAll ?

          <div className="doctor-card bg-[#2d2d2d] rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5 mb-5">
            <div className="doctor-card-header flex justify-between items-center mb-3 pb-3 border-b border-[#333333]">
              <h2 className="doctor-card-title m-0 text-lg font-bold text-[#ffffff] flex items-center">
                All Appointments
              </h2>

              <button onClick={() => setViewAll(false)}
                className="btn btn-outline btn-sm view-all bg-transparent border border-[#dcd6d6] text-[#ffffff] py-2 px-4 rounded-md text-sm cursor-pointer"
                data-section="appointments"
              >
                View Todays
              </button>
            </div>
            <div className="appointment-list mt-4 scroll-mt-5">
              {Array.from({ length: 10 }).map((_, i) => {
                return (
                  <div key={i} className="appointment-item flex items-center py-3 border-b border-[#333333]">
                    <div className="appointment-time w-[80px] pr-4 font-medium text-[#ffffff]">September 15, 2025</div>
                    <div className="appointment-patient flex-1 flex items-center gap-2.5">
                      <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className='w-10 h-10 rounded-full object-cover' alt="Patient Avatar" />
                      <div className="appointment-patient-info">
                        <h4 className='m-0 text-base text-[#ffffff]'>John Smith</h4>
                        <p className='mt-0 mb-0 text-sm text-[#b0b0b0]'>ID: PT-10045</p>
                      </div>
                    </div>
                    <div className="appointment-type follow-up px-2.5 py-1 rounded text-[13px] bg-[rgba(255,193,7,0.2)] text-[#ffc107]">Pending</div>
                    <div className="appointment-actions ml-4">
                      <button onClick={() => {
                        setCurrentAppointment({
                          id: i,
                          patientName: "John Smith",
                          date: "2025-09-15",
                          time: "09:00",
                          status: "Pending"
                        });
                        setShowModal(true)
                      }} className="appointment-action-btn w-8 h-8 rounded  flex items-center justify-center border-white border bg-[#2d2d2d] text-white border-1 cursor-pointer transition-all duration-200 ease-in-out">
                        <FaRegEdit />
                      </button>
                    </div>

                  </div>
                )
              })}

              <div className="appointment-item flex items-center py-3 border-b border-[#333333]">
                <div className="appointment-time w-[80px] pr-4 font-medium text-[#ffffff]">August 4,2025</div>
                <div className="appointment-patient flex-1 flex items-center gap-2.5">
                  <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className='w-10 h-10 rounded-full object-cover' alt="Patient Avatar" />
                  <div className="appointment-patient-info">
                    <h4 className='m-0 text-base text-[#ffffff]'>John Smith</h4>
                    <p className='mt-0 mb-0 text-sm text-[#b0b0b0]'>ID: PT-10045</p>
                  </div>
                </div>
                <div className="appointment-type follow-up px-2.5 py-1 rounded text-[13px] bg-[#4caf50] text-[rgba(76, 175, 80, 0.2)]">Completed</div>
              </div>

              <div className="appointment-item flex items-center py-3 border-b border-[#333333]">
                <div className="appointment-time w-[80px] pr-4 font-medium text-[#ffffff]">August 4,2025</div>
                <div className="appointment-patient flex-1 flex items-center gap-2.5">
                  <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className='w-10 h-10 rounded-full object-cover' alt="Patient Avatar" />
                  <div className="appointment-patient-info">
                    <h4 className='m-0 text-base text-[#ffffff]'>John Smith</h4>
                    <p className='mt-0 mb-0 text-sm text-[#b0b0b0]'>ID: PT-10045</p>
                  </div>
                </div>
                <div className="appointment-type follow-up px-2.5 py-1 rounded text-[13px] bg-[#4caf50] text-[rgba(76, 175, 80, 0.2)]">Completed</div>
              </div>

            </div>
          </div>

          : 
          <div className="doctor-card bg-[#2d2d2d] rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5 mb-5">
            <div className="doctor-card-header flex justify-between items-center mb-3 pb-3 border-b border-[#333333]">
              <h2 className="doctor-card-title m-0 text-lg font-bold text-[#ffffff] flex items-center">
                Today's Appointments
              </h2>
              <button onClick={() => setViewAll(true)}
                className="btn btn-outline btn-sm view-all bg-transparent border border-[#dcd6d6] text-[#ffffff] py-2 px-4 rounded-md text-sm cursor-pointer"
                data-section="appointments"
              >
                View All
              </button>
            </div>
            <div className="appointment-list mt-4 scroll-mt-5">
              <div className="appointment-item flex items-center py-3 border-b border-[#333333]">
                <div className="appointment-time w-[80px] pr-4 font-medium text-[#ffffff]">09:00 AM</div>
                <div className="appointment-patient flex-1 flex items-center gap-2.5">
                  <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className='w-10 h-10 rounded-full object-cover' alt="Patient Avatar" />
                  <div className="appointment-patient-info">
                    <h4 className='m-0 text-base text-[#ffffff]'>John Smith</h4>
                    <p className='mt-0 mb-0 text-sm text-[#b0b0b0]'>ID: PT-10045</p>
                  </div>
                </div>
                <div className="appointment-type follow-up px-2.5 py-1 rounded text-[13px] bg-[rgba(255,193,7,0.2)] text-[#ffc107]">Pending</div>
                <div className="appointment-actions ml-4">
                  <button className="appointment-action-btn w-8 h-8 rounded  flex items-center justify-center border-white border bg-[#2d2d2d] text-white border-1 cursor-pointer transition-all duration-200 ease-in-out">
                    <FaRegEdit />
                  </button>
                </div>
              </div>
              <div className="appointment-item flex items-center py-3 border-b border-[#333333]">
                <div className="appointment-time w-[80px] pr-4 font-medium text-[#ffffff]">09:00 AM</div>
                <div className="appointment-patient flex-1 flex items-center gap-2.5">
                  <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className='w-10 h-10 rounded-full object-cover' alt="Patient Avatar" />
                  <div className="appointment-patient-info">
                    <h4 className='m-0 text-base text-[#ffffff]'>John Smith</h4>
                    <p className='mt-0 mb-0 text-sm text-[#b0b0b0]'>ID: PT-10045</p>
                  </div>
                </div>
                <div className="appointment-type follow-up px-2.5 py-1 rounded text-[13px] bg-[#4caf50] text-[rgba(76, 175, 80, 0.2)]">Completed</div>
              </div>

              <div className="appointment-item flex items-center py-3 border-b border-[#333333]">
                <div className="appointment-time w-[80px] pr-4 font-medium text-[#ffffff]">09:00 AM</div>
                <div className="appointment-patient flex-1 flex items-center gap-2.5">
                  <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className='w-10 h-10 rounded-full object-cover' alt="Patient Avatar" />
                  <div className="appointment-patient-info">
                    <h4 className='m-0 text-base text-[#ffffff]'>John Smith</h4>
                    <p className='mt-0 mb-0 text-sm text-[#b0b0b0]'>ID: PT-10045</p>
                  </div>
                </div>
                <div className="appointment-type follow-up px-2.5 py-1 rounded text-[13px] bg-[rgba(255,193,7,0.2)] text-[#ffc107]">Pending</div>
                <div className="appointment-actions ml-4">
                  <button className="appointment-action-btn w-8 h-8 rounded  flex items-center justify-center border-white border bg-[#2d2d2d] text-white border-1 cursor-pointer transition-all duration-200 ease-in-out">
                    <FaRegEdit />
                  </button>
                </div>
              </div>

            </div>
          </div>
        }
      </section>

    </div>
  )
}
