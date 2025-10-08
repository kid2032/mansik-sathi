import React, { useContext } from 'react'
import ThemeContext from '../../useContext/createContext'
import { useNavigate } from 'react-router-dom'
import { FaRegEdit } from "react-icons/fa";


export default function DoctorDashboard() {
    const navigate = useNavigate()
    const { minimize, lowPc } = useContext(ThemeContext)
    return (
        <div className={`  mt-20 px-6 rounded-none relative z-0 grid  overflow-x-hidden ${lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`}`} >
            <main className="doctor-content ">
                {/* Dashboard Section */}
                <section id="dashboard" className="content-section block active">
                    <div className="doctor-header flex bg-[#2d2d2d] justify-between items-center mb-5 bg-secondary p-4 rounded-lg shadow-md">
                        <h1 className='m-0 text-2xl text-white'>Doctor Dashboard</h1>

                    </div>
                    {/* Stats Row */}
                    <div className="stats-row grid grid-cols-2 gap-5 mb-5 xl:grid-cols-2   lg:grid-cols-2">
                        <div className="stat-box bg-[#2c3036] rounded-lg p-6 flex items-center gap-4 shadow-md">
                            <div className="stat-icon patients w-12 h-12 rounded-lg bg-[#2b7cf6] flex items-center justify-center text-[#26c6bd] text-xl">
                                <i className="fas fa-user-injured" />
                            </div>
                            <div className="stat-info">
                                <h3 className='m-0 text-2xl text-white'>128</h3>
                                <p className='mt-1 text-sm text-gray-400'>Total Patients</p>
                            </div>
                        </div>
                        <div className="stat-box bg-[#2c3036] rounded-lg p-6 flex items-center gap-4 shadow-md">
                            <div className="stat-icon appointments w-12 h-12 rounded-lg bg-[#26c6bd] flex items-center justify-center text-[#26c6bd] text-xl">
                                <i className="fas fa-calendar-check" />
                            </div>
                            <div className="stat-info">
                                <h3 className='m-0 text-2xl text-white'>12</h3>
                                <p className='mt-1 text-sm text-gray-400'>Today's Appointments</p>
                            </div>
                        </div>

                    </div>
                    {/* Main Content Grid */}
                    <div
                        className="doctor-grid-layout grid grid-cols-2 gap-5 max-md:grid-cols-1"

                    >
                        {/* Left Column */}
                        <div>
                            {/* Today's Appointments */}
                            <div className="doctor-card bg-[#2d2d2d] rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5 mb-5">
                                <div className="doctor-card-header flex justify-between items-center mb-3 pb-3 border-b border-[#333333]">
                                    <h2 className="doctor-card-title m-0 text-lg font-bold text-[#ffffff] flex items-center">
                                        Today's Appointments
                                    </h2>
                                    <button onClick={() => navigate("/doctor/appointment")}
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
                            {/* Recent Medical Records */}
                            <div className="doctor-card bg-[#2d2d2d] rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5 mb-5">
                                <div className="doctor-card-header flex justify-between items-center mb-3 pb-3 border-b border-[#333333]">
                                    <h2 className="doctor-card-title m-0 text-lg font-bold text-[#ffffff] flex items-center">
                                        Notifications
                                    </h2>
                                </div>
                                <div className="notification-list mt-4 scroll-mt-5">
                                    {Array.from({ length: 5 }).map((_, i) => {
                                        return (
                                            <div className="notification-item bg-[#2c3036] rounded-lg p-4 mb-3 border border-[#3a3d42]">
                                                <div className="notification-header flex justify-between items-center mb-2">
                                                    <h3 className="text-white text-base font-medium">New Appointment Scheduled</h3>
                                                    <span className="text-sm text-gray-400">2 mins ago</span>
                                                </div>
                                                <p className="text-gray-400 text-sm">You have a new appointment scheduled with John Smith at 10:00 AM.</p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>                        </div>
                        {/* Right Column */}
                        <div>
                            {/* Recent Patients */}
                            <div className="doctor-card bg-[#2d2d2d] rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5 mb-5">
                                <div className="doctor-card-header flex justify-between items-center mb-3 pb-3 border-b border-[#333333]">
                                    <h2 className="doctor-card-title m-0 text-lg font-bold text-[#ffffff] flex items-center">
                                        Recent Patients
                                    </h2>


                                </div>
                                <div className="appointment-list mt-4 scroll-mt-5">
                                    {Array.from({ length: 4 }).map((_, i) => {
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
                            {/* Quick Actions */}
                            {/* <div className="doctor-card" style={{ marginTop: 20 }}>
                                <div className="doctor-card-header">
                                    <h2 className="doctor-card-title">
                                        <i className="fas fa-bolt" /> Quick Actions
                                    </h2>
                                </div>
                                <div
                                    style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
                                >
                                    <button
                                        className="btn btn-outline"
                                        style={{ textAlign: "left", padding: 12 }}
                                    >
                                        <i className="fas fa-calendar-plus" style={{ marginRight: 8 }} />{" "}
                                        Schedule Appointment
                                    </button>
                                    <button
                                        className="btn btn-outline"
                                        style={{ textAlign: "left", padding: 12 }}
                                    >
                                        <i className="fas fa-file-medical" style={{ marginRight: 8 }} />{" "}
                                        Create Medical Record
                                    </button>
                                    <button
                                        className="btn btn-outline"
                                        style={{ textAlign: "left", padding: 12 }}
                                    >
                                        <i className="fas fa-prescription" style={{ marginRight: 8 }} />{" "}
                                        Write Prescription
                                    </button>
                                    <button
                                        className="btn btn-outline"
                                        style={{ textAlign: "left", padding: 12 }}
                                    >
                                        <i className="fas fa-flask" style={{ marginRight: 8 }} /> Order
                                        Lab Test
                                    </button>
                                </div>
                            </div> */}
                        </div>
                    </div>
                </section>
            </main>


        </div>
    )
}
