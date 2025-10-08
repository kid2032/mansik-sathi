import React, { useContext } from 'react'
import ThemeContext from '../useContext/createContext'

export default function DoctorProfile() {
    
    const { minimize, lowPc } = useContext(ThemeContext)

    return (
        <div  className={`  mt-20 px-6 rounded-none relative z-0 grid  overflow-x-hidden ${lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`}`} >
            <main className="doctor-content p-5 text-white bg-[#1e2124] overflow-y-auto ">
                <div className="doctor-header">
                    <h1>Doctor Profile</h1>
                    <div className="doctor-header-actions">
                        <button className="bg-[#26c6bd] text-[#fff] border-none inline-flex items-center p-[0.625rem 1.25rem] text-sm font-medium rounded-md transition-all transition-[0.2s ease-in-out] cursor-pointer gap-2">
                            <i className="fas fa-edit" /> Edit Profile
                        </button>
                    </div>
                </div>
                {/* Profile Overview */}
                <div className="profile-overview mb-5">
                    <div className="profile-header bg-[#2c3036]  rounded-lg p-5 flex items-center gap-5 relative shadow-[0_2px_5px_rgba(0,_0,_0,_0.3)]">
                        <div className="profile-avatar-container relative">
                            <img
                                src="/placeholder.svg?height=150&width=150"
                                alt="Doctor Avatar"
                                className="profile-avatar w-[150px] h-[150px] rounded-full object-cover border-[4px solid #3a3d42]"
                            />
                            <button className="change-avatar-btn border-[2px solid #3a3d42] bg-[#2c3036] absolute bottom-1 right-1 w-9 h-9 text-white flex items-center justify-center cursor-pointer trasition transition-all duration-200 ease-linear ">
                                <i className="fas fa-camera" />
                            </button>
                        </div>
                        <div className="profile-info flex-1">
                            <h2 className='m-[0 0 5px 0] text-2xl text-white'> Dr. Sarah Johnson</h2>
                            <p className="profile-title m-[0 0 15px 0] text-base text-[#a0a8b1]">Cardiologist</p>
                            <div className="profile-badges justify-center">
                                <span className="profile-badge p-[5px 10px] rounded-md text-[13px] items-center flex gap-1 text-white bg-[rgba(38, 198, 189, 0.1)] ">
                                    <i className="fas fa-certificate" /> Board Certified
                                </span>
                                <span className="profile-badge  p-[5px 10px] rounded-md text-[13px] items-center flex gap-1 text-white bg-[rgba(38, 198, 189, 0.1)]">
                                    <i className="fas fa-star" /> Senior Consultant
                                </span>
                                <span className="profile-badge  p-[5px 10px] rounded-md text-[13px] items-center flex gap-1 text-white bg-[rgba(38, 198, 189, 0.1)]">
                                    <i className="fas fa-user-md" /> 15+ Years Experience
                                </span>
                            </div>
                            <div className="profile-contact max-md:justify-center flex flex-wrap gap-4 ">
                                <div className="contact-item flex items-center gap-2 text-sm text-[#a0a8b1]">
                                    <i className="fas fa-envelope" />
                                    <span>sarah.johnson@hospitronix.com</span>
                                </div>
                                <div className="contact-item  flex items-center gap-2 text-sm text-[#a0a8b1]">
                                    <i className="fas fa-phone" />
                                    <span>+1 (555) 123-4567</span>
                                </div>
                                <div className="contact-item flex items-center gap-2 text-sm text-[#a0a8b1]">
                                    <i className="fas fa-id-badge" />
                                    <span>ID: DOC-10023</span>
                                </div>
                            </div>
                        </div>
                        <div className="profile-status max-md:static max-md:justify-center max-md:mt-4 absolute top-5 right-5 flex items-center gap-2 text-[14px] text-white">
                            <div className="status-indicator active bg-white w-3 h-3 rounded-full bg-[#4caf50]" />
                            <span>Active</span>
                        </div>
                    </div>
                </div>
                {/* Profile Tabs */}
                <div className="profile-tabs flex bg-[var(--doctor-card-bg)] rounded-lg overflow-hidden mb-5 shadow-[0_2px_5px_rgba(0,0,0,0.3)] max-md:flex-wrap">
                    <div className="profile-tab active  px-5 py-4 cursor-pointer text-[#a0a8b1] font-medium transition-all duration-200 ease-in-out text-center flex-1 border-b-3 border-transparent hover:text-white hover:bg-[#3a3d42] hover:border-b-white max-md:flex-[0_0_33.333%]" data-tab="personal">
                        Personal Information
                    </div>
                    <div className="profile-tab  px-5 py-4 cursor-pointer text-[#a0a8b1] font-medium transition-all duration-200 ease-in-out text-center flex-1 border-b-3 border-transparent    max-md:flex-[0_0_33.333%]" data-tab="qualifications">
                        Qualifications
                    </div>
                    <div className="profile-tab  px-5 py-4 cursor-pointer text-[#a0a8b1] font-medium transition-all duration-200 ease-in-out text-center flex-1 border-b-3 border-transparent    max-md:flex-[0_0_33.333%]" data-tab="schedule">
                        Schedule
                    </div>
                    <div className="profile-tab  px-5 py-4 cursor-pointer text-[#a0a8b1] font-medium transition-all duration-200 ease-in-out text-center flex-1 border-b-3 border-transparent    max-md:flex-[0_0_33.333%]" data-tab="performance">
                        Performance
                    </div>
                    <div className="profile-tab  px-5 py-4 cursor-pointer text-[#a0a8b1] font-medium transition-all duration-200 ease-in-out text-center flex-1 border-b-3 border-transparent    max-md:flex-[0_0_33.333%]" data-tab="documents">
                        Documents
                    </div>
                </div>
                {/* Profile Content */}
                <div className="profile-content ">
                    {/* Personal Information Tab */}
                    <div className="profile-tab-content active block" id="personal">

                        <div className="doctor-card bg-[#2c3036] rounded-lg mb-5 shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5">
                            <div className="doctor-card-header flex justify-between items-center mb-4">
                                <h2 className="doctor-card-title text-white text-xl font-semibold">
                                    <i className="fas fa-user" /> Personal Information
                                </h2>
                                <button className="btn inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ease-in-out gap-2 cursor-pointer bg-transparent border border-[#3a3d42] text-white">
                                    <i className="fas fa-edit" /> Edit
                                </button>
                            </div>
                            <div className="profile-details">
                                <div className="profile-detail-row grid grid-cols-2 gap-5 mb-5 max-lg:grid-cols-1 max-lg:gap-4">
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Full Name</label>
                                        <p>Dr. Sarah Elizabeth Johnson</p>
                                    </div>
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Date of Birth</label>
                                        <p>June 15, 1980</p>
                                    </div>
                                </div>
                                <div className="profile-detail-row grid grid-cols-2 gap-5 mb-5 max-lg:grid-cols-1 max-lg:gap-4">
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Gender</label>
                                        <p>Female</p>
                                    </div>
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Blood Group</label>
                                        <p>O+</p>
                                    </div>
                                </div>
                                <div className="profile-detail-row grid grid-cols-2 gap-5 mb-5 max-lg:grid-cols-1 max-lg:gap-4">
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Nationality</label>
                                        <p>American</p>
                                    </div>
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Languages</label>
                                        <p>English, Spanish</p>
                                    </div>
                                </div>
                                <div className="profile-detail-row grid grid-cols-2 gap-5 mb-5 max-lg:grid-cols-1 max-lg:gap-4">
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Address</label>
                                        <p>123 Medical Center Drive, Boston, MA 02115</p>
                                    </div>
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Emergency Contact</label>
                                        <p>Robert Johnson (Spouse): +1 (555) 987-6543</p>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className="doctor-card bg-[#2c3036] rounded-lg mb-5 shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5">
                            <div className="doctor-card-header flex justify-between items-center mb-4">
                                <h2 className="doctor-card-title text-white text-xl font-semibold">
                                    <i className="fas fa-hospital-user" /> Department Information
                                </h2>
                                <button className="btn inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ease-in-out gap-2 cursor-pointer bg-transparent border border-[#3a3d42] text-white">
                                    <i className="fas fa-edit" /> Edit
                                </button>
                            </div>
                            <div className="profile-details">
                                <div className="profile-detail-row grid grid-cols-2 gap-5 mb-5 max-lg:grid-cols-1 max-lg:gap-4">
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Department</label>
                                        <p>Cardiology</p>
                                    </div>
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Position</label>
                                        <p>Senior Consultant</p>
                                    </div>
                                </div>
                                <div className="profile-detail-row grid grid-cols-2 gap-5 mb-5 max-lg:grid-cols-1 max-lg:gap-4">
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Join Date</label>
                                        <p>March 10, 2010</p>
                                    </div>
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Employee ID</label>
                                        <p>DOC-10023</p>
                                    </div>
                                </div>
                                <div className="profile-detail-row grid grid-cols-2 gap-5 mb-5 max-lg:grid-cols-1 max-lg:gap-4">
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Specialization</label>
                                        <p>Interventional Cardiology, Cardiac Electrophysiology</p>
                                    </div>
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Reporting To</label>
                                        <p>Dr. Michael Chen (Head of Cardiology)</p>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className="doctor-card bg-[#2c3036] rounded-lg mb-5 shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5">
                            <div className="doctor-card-header flex justify-between items-center mb-4">
                                <h2 className="doctor-card-title text-white text-xl font-semibold">
                                    <i className="fas fa-key" /> Account Information
                                </h2>
                                <button className="btn inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ease-in-out gap-2 cursor-pointer bg-transparent border border-[#3a3d42] text-white">
                                    <i className="fas fa-edit" /> Edit
                                </button>
                            </div>
                            <div className="profile-details">
                                <div className="profile-detail-row grid grid-cols-2 gap-5 mb-5 max-lg:grid-cols-1 max-lg:gap-4">
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Email</label>
                                        <p>sarah.johnson@hospitronix.com</p>
                                    </div>
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Username</label>
                                        <p>dr.sjohnson</p>
                                    </div>
                                </div>
                                <div className="profile-detail-row grid grid-cols-2 gap-5 mb-5 max-lg:grid-cols-1 max-lg:gap-4">
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Password</label>
                                        <p>••••••••••••</p>
                                    </div>
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Last Password Change</label>
                                        <p>January 15, 2025</p>
                                    </div>
                                </div>
                                <div className="profile-detail-row grid grid-cols-2 gap-5 mb-5 max-lg:grid-cols-1 max-lg:gap-4">
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Two-Factor Authentication</label>
                                        <p>Enabled</p>
                                    </div>
                                    <div className="profile-detail flex flex-col gap-1">
                                        <label className="text-[14px] text-[#a0a8b1]">Account Status</label>
                                        <p>Active</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Qualifications Tab */}
                    <div className="profile-tab-content hidden" id="qualifications">
                        <div className="doctor-card bg-[#2c3036] rounded-lg mb-5 shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5">
                            <div className="doctor-card-header flex justify-between items-center mb-4">
                                <h2 className="doctor-card-title text-white text-xl font-semibold">
                                    <i className="fas fa-graduation-cap" /> Education
                                </h2>
                                <button className="btn inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ease-in-out gap-2 cursor-pointer bg-blue-600 border border-[#3a3d42] text-white">
                                    <i className="fas fa-plus" /> Add Education
                                </button>
                            </div>
                            <div className="qualification-list flex flex-col gap-4">
                                <div className="qualification-item flex gap-4 bg-[#3a3d42] rounded-lg p-4 border border-[#3a3d42]">
                                    <div className="qualification-icon w-[50px] h-[50px] rounded-lg bg-white text-black flex items-center justify-center text-[20px] flex-shrink-0">
                                        <i className="fas fa-university" />
                                    </div>
                                    <div className="qualification-details flex-1">
                                        <h3 className="m-0 mb-1 text-base text-white">Doctor of Medicine (MD)</h3>
                                        <p className="m-0 mb-1 text-sm text-[#a0a8b1]">Harvard Medical School</p>
                                        <p className="qualification-date m-0 mb-1 text-sm text-[#a0a8b1]">2000 - 2004</p>
                                        <p className="qualification-description m-0 mb-1 text-sm text-[#a0a8b1]">
                                            Graduated with honors. Specialized in Cardiovascular Medicine.
                                        </p>
                                    </div>
                                    <div className="qualification-actions flex flex-col gap-2">
                                        <button className="action-btn w-[32px] h-[32px] rounded-sm bg-[#dcdfe4] text-[#a0a8b1] flex items-center justify-center cursor-pointer transition-all duration-200 ease-in-out">
                                            <i className="fas fa-edit" />
                                        </button>
                                        <button className="action-btn w-[32px] h-[32px] rounded-sm bg-[#dcdfe4] text-[#a0a8b1] flex items-center justify-center cursor-pointer transition-all duration-200 ease-in-out">
                                            <i className="fas fa-trash-alt" />
                                        </button>
                                    </div>
                                </div>

                                <div className="qualification-item flex gap-4 bg-[#3a3d42] rounded-lg p-4 border border-[#3a3d42]">
                                    <div className="qualification-icon w-[50px] h-[50px] rounded-lg bg-white text-black flex items-center justify-center text-[20px] flex-shrink-0">
                                        <i className="fas fa-university" />
                                    </div>
                                    <div className="qualification-details flex-1">
                                        <h3 className="text-base text-white">Bachelor of Science in Biology</h3>
                                        <p className="text-sm text-[#a0a8b1]">Massachusetts Institute of Technology</p>
                                        <p className="qualification-date text-sm text-[#a0a8b1]">1996 - 2000</p>
                                        <p className="qualification-description text-sm text-[#a0a8b1]">
                                            Graduated summa cum laude. Research focus on Cellular Biology.
                                        </p>
                                    </div>
                                    <div className="qualification-actions flex flex-col gap-2">
                                        <button className="action-btn w-[32px] h-[32px] rounded-sm bg-[#dcdfe4] text-[#a0a8b1] flex items-center justify-center cursor-pointer transition-all duration-200 ease-in-out">
                                            <i className="fas fa-edit" />
                                        </button>
                                        <button className="action-btn w-[32px] h-[32px] rounded-sm bg-[#dcdfe4] text-[#a0a8b1] flex items-center justify-center cursor-pointer transition-all duration-200 ease-in-out">
                                            <i className="fas fa-trash-alt" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="doctor-card bg-[#2c3036] rounded-lg mb-5 shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5">
                            <div className="doctor-card-header flex justify-between items-center mb-4">
                                <h2 className="doctor-card-title text-white text-xl font-semibold">
                                    <i className="fas fa-briefcase" /> Experience
                                </h2>
                                <button className="btn inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ease-in-out gap-2 cursor-pointer bg-blue-600 border border-[#3a3d42] text-white">
                                    <i className="fas fa-plus" /> Add Experience
                                </button>
                            </div>
                            <div className="qualification-list">
                                <div className="qualification-item flex gap-4 bg-[#3a3d42] rounded-lg p-4 border border-[#3a3d42] mb-4">
                                    <div className="qualification-icon w-[50px] h-[50px] rounded-lg bg-white text-black flex items-center justify-center text-[20px] flex-shrink-0">
                                        <i className="fas fa-hospital" />
                                    </div>
                                    <div className="qualification-details flex-1">
                                        <h3 className="m-0 text-base text-white">Senior Consultant, Cardiology</h3>
                                        <p className="m-0 text-sm text-[#a0a8b1]">Hospitronix Medical Center</p>
                                        <p className="qualification-date m-0 text-sm text-[#a0a8b1]">2010 - Present</p>
                                        <p className="qualification-description m-0 text-sm text-[#a0a8b1]">
                                            Leading the Interventional Cardiology team. Specializing in complex cardiac procedures and patient care management.
                                        </p>
                                    </div>
                                    <div className="qualification-actions flex flex-col gap-2">
                                        <button className="action-btn w-[32px] h-[32px] rounded-sm bg-[#dcdfe4] text-[#a0a8b1] flex items-center justify-center cursor-pointer transition-all duration-200 ease-in-out">
                                            <i className="fas fa-edit" />
                                        </button>
                                        <button className="action-btn w-[32px] h-[32px] rounded-sm bg-[#dcdfe4] text-[#a0a8b1] flex items-center justify-center cursor-pointer transition-all duration-200 ease-in-out">
                                            <i className="fas fa-trash-alt" />
                                        </button>
                                    </div>
                                </div>

                                <div className="qualification-item flex gap-4 bg-[#3a3d42] rounded-lg p-4 border border-[#3a3d42] mb-4">
                                    <div className="qualification-icon w-[50px] h-[50px] rounded-lg bg-white text-black flex items-center justify-center text-[20px] flex-shrink-0">
                                        <i className="fas fa-hospital" />
                                    </div>
                                    <div className="qualification-details flex-1">
                                        <h3 className="m-0 text-base text-white">Attending Physician, Cardiology</h3>
                                        <p className="m-0 text-sm text-[#a0a8b1]">Boston General Hospital</p>
                                        <p className="qualification-date m-0 text-sm text-[#a0a8b1]">2004 - 2010</p>
                                        <p className="qualification-description m-0 text-sm text-[#a0a8b1]">
                                            Managed cardiac care unit. Performed diagnostic procedures and developed treatment plans for cardiac patients.
                                        </p>
                                    </div>
                                    <div className="qualification-actions flex flex-col gap-2">
                                        <button className="action-btn w-[32px] h-[32px] rounded-sm bg-[#dcdfe4] text-[#a0a8b1] flex items-center justify-center cursor-pointer transition-all duration-200 ease-in-out">
                                            <i className="fas fa-edit" />
                                        </button>
                                        <button className="action-btn w-[32px] h-[32px] rounded-sm bg-[#dcdfe4] text-[#a0a8b1] flex items-center justify-center cursor-pointer transition-all duration-200 ease-in-out">
                                            <i className="fas fa-trash-alt" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="doctor-card bg-[#2c3036] rounded-lg mb-5 shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5">
                            <div className="doctor-card-header flex justify-between items-center mb-4">
                                <h2 className="doctor-card-title text-white text-xl font-semibold">
                                    <i className="fas fa-certificate" /> Certifications
                                </h2>
                                <button className="btn btn-sm btn-primary inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ease-in-out gap-2 cursor-pointer bg-blue-600 border border-[#3a3d42] text-white">
                                    <i className="fas fa-plus" /> Add Certification
                                </button>
                            </div>
                            <div className="qualification-list">
                                <div className="qualification-item flex gap-4 bg-[#3a3d42] rounded-lg p-4 border border-[#3a3d42] mb-4">
                                    <div className="qualification-icon w-[50px] h-[50px] rounded-lg bg-white text-black flex items-center justify-center text-[20px] flex-shrink-0">
                                        <i className="fas fa-award" />
                                    </div>
                                    <div className="qualification-details flex-1">
                                        <h3 className="m-0 text-base text-white">Board Certification in Cardiovascular Disease</h3>
                                        <p className="m-0 text-sm text-[#a0a8b1]">American Board of Internal Medicine</p>
                                        <p className="qualification-date m-0 text-sm text-[#a0a8b1]">2006 - Present</p>
                                        <p className="qualification-description m-0 text-sm text-[#a0a8b1]">
                                            Certification ID: CVD-78923. Last renewed in 2021.
                                        </p>
                                    </div>
                                    <div className="qualification-actions flex flex-col gap-2">
                                        <button className="action-btn w-[32px] h-[32px] rounded-sm bg-[#dcdfe4] text-[#a0a8b1] flex items-center justify-center cursor-pointer transition-all duration-200 ease-in-out">
                                            <i className="fas fa-edit" />
                                        </button>
                                        <button className="action-btn w-[32px] h-[32px] rounded-sm bg-[#dcdfe4] text-[#a0a8b1] flex items-center justify-center cursor-pointer transition-all duration-200 ease-in-out">
                                            <i className="fas fa-trash-alt" />
                                        </button>
                                    </div>
                                </div>

                                <div className="qualification-item flex gap-4 bg-[#3a3d42] rounded-lg p-4 border border-[#3a3d42] mb-4">
                                    <div className="qualification-icon w-[50px] h-[50px] rounded-lg bg-white text-black flex items-center justify-center text-[20px] flex-shrink-0">
                                        <i className="fas fa-award" />
                                    </div>
                                    <div className="qualification-details flex-1">
                                        <h3 className="m-0 text-base text-white">Certification in Advanced Cardiac Life Support (ACLS)</h3>
                                        <p className="m-0 text-sm text-[#a0a8b1]">American Heart Association</p>
                                        <p className="qualification-date m-0 text-sm text-[#a0a8b1]">2004 - Present</p>
                                        <p className="qualification-description m-0 text-sm text-[#a0a8b1]">
                                            Certification ID: ACLS-45678. Renewed every 2 years.
                                        </p>
                                    </div>
                                    <div className="qualification-actions flex flex-col gap-2">
                                        <button className="action-btn w-[32px] h-[32px] rounded-sm bg-[#dcdfe4] text-[#a0a8b1] flex items-center justify-center cursor-pointer transition-all duration-200 ease-in-out">
                                            <i className="fas fa-edit" />
                                        </button>
                                        <button className="action-btn w-[32px] h-[32px] rounded-sm bg-[#dcdfe4] text-[#a0a8b1] flex items-center justify-center cursor-pointer transition-all duration-200 ease-in-out">
                                            <i className="fas fa-trash-alt" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Schedule Tab */}
                    <div className="profile-tab-content hidden" id="schedule">
                        <div className="doctor-card bg-[#2c3036] rounded-lg mb-5 shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5">
                            <div className="doctor-card-header flex justify-between items-center mb-4">
                                <h2 className="doctor-card-title text-white text-xl font-semibold">
                                    <i className="fas fa-calendar-alt" /> Weekly Schedule
                                </h2>
                                <button className="btn inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ease-in-out gap-2 cursor-pointer bg-blue-600 border border-[#3a3d42] text-white">
                                    <i className="fas fa-edit" /> Edit Schedule
                                </button>
                            </div>
                            <div className="schedule-container p-[10px 0]">
                                <div className="schedule-days flex flex-col gap-4">
                                    <div className="schedule-day bg-gray-800 border border-gray-600 rounded-lg overflow-hidden">
                                        <div className="day-header bg-gray-900 text-white px-4 py-2.5 font-medium">Monday</div>
                                        <div className="day-slots p-2.5 flex flex-col gap-2">
                                            <div className="time-slot active flex justify-between p-2.5 rounded-md bg-white/10 text-[#a0a8b1]">
                                                <span className="time font-medium">09:00 - 12:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Outpatient Clinic</span>
                                            </div>
                                            <div className="time-slot active flex justify-between p-2.5 rounded-md bg-white/10 text-[#a0a8b1]">
                                                <span className="time font-medium">13:00 - 15:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Procedures</span>
                                            </div>
                                            <div className="time-slot flex justify-between p-2.5 rounded-md bg-[#2c3036] text-[#a0a8b1]">
                                                <span className="time font-medium">15:00 - 17:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Available</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="schedule-day bg-gray-800 border border-gray-600 rounded-lg overflow-hidden">
                                        <div className="day-header bg-gray-900 text-white px-4 py-2.5 font-medium">Tuesday</div>
                                        <div className="day-slots p-2.5 flex flex-col gap-2">
                                            <div className="time-slot active flex justify-between p-2.5 rounded-md bg-white/10 text-[#a0a8b1]">
                                                <span className="time font-medium">09:00 - 13:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Surgery</span>
                                            </div>
                                            <div className="time-slot active flex justify-between p-2.5 rounded-md bg-white/10 text-[#a0a8b1]">
                                                <span className="time font-medium">14:00 - 17:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Outpatient Clinic</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="schedule-day bg-gray-800 border border-gray-600 rounded-lg overflow-hidden">
                                        <div className="day-header bg-gray-900 text-white px-4 py-2.5 font-medium">Wednesday</div>
                                        <div className="day-slots p-2.5 flex flex-col gap-2">
                                            <div className="time-slot active flex justify-between p-2.5 rounded-md bg-white/10 text-[#a0a8b1]">
                                                <span className="time font-medium">09:00 - 11:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Department Meeting</span>
                                            </div>
                                            <div className="time-slot active flex justify-between p-2.5 rounded-md bg-white/10 text-[#a0a8b1]">
                                                <span className="time font-medium">11:00 - 13:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Research</span>
                                            </div>
                                            <div className="time-slot active flex justify-between p-2.5 rounded-md bg-white/10 text-[#a0a8b1]">
                                                <span className="time font-medium">14:00 - 17:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Outpatient Clinic</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="schedule-day bg-gray-800 border border-gray-600 rounded-lg overflow-hidden">
                                        <div className="day-header bg-gray-900 text-white px-4 py-2.5 font-medium">Thursday</div>
                                        <div className="day-slots p-2.5 flex flex-col gap-2">
                                            <div className="time-slot active flex justify-between p-2.5 rounded-md bg-white/10 text-[#a0a8b1]">
                                                <span className="time font-medium">09:00 - 12:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Procedures</span>
                                            </div>
                                            <div className="time-slot active flex justify-between p-2.5 rounded-md bg-white/10 text-[#a0a8b1]">
                                                <span className="time font-medium">13:00 - 15:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Outpatient Clinic</span>
                                            </div>
                                            <div className="time-slot active flex justify-between p-2.5 rounded-md bg-white/10 text-[#a0a8b1]">
                                                <span className="time font-medium">15:00 - 17:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Resident Teaching</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="schedule-day bg-gray-800 border border-gray-600 rounded-lg overflow-hidden">
                                        <div className="day-header bg-gray-900 text-white px-4 py-2.5 font-medium">Friday</div>
                                        <div className="day-slots p-2.5 flex flex-col gap-2">
                                            <div className="time-slot active flex justify-between p-2.5 rounded-md bg-white/10 text-[#a0a8b1]">
                                                <span className="time font-medium">09:00 - 12:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Outpatient Clinic</span>
                                            </div>
                                            <div className="time-slot active flex justify-between p-2.5 rounded-md bg-white/10 text-[#a0a8b1]">
                                                <span className="time font-medium">13:00 - 16:00</span>
                                                <span className="slot-type text-[#a0a8b1]">Research</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="schedule-day weekend">
                                        <div className="day-header bg-[#333333]">Saturday</div>
                                        <div className="day-slots">
                                            <div className="time-slot">
                                                <span className="time">Off Duty</span>
                                                <span className="slot-type">Weekend</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="schedule-day weekend">
                                        <div className="day-header bg-[#333333]">Sunday</div>
                                        <div className="day-slots">
                                            <div className="time-slot">
                                                <span className="time">Off Duty</span>
                                                <span className="slot-type">Weekend</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="doctor-card bg-[#2c3036] rounded-lg mb-5 shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-5">
                            <div className="doctor-card-header flex justify-between items-center mb-4">
                                <h2 className="doctor-card-title text-white text-xl font-semibold" >
                                    <i className="fas fa-phone-alt" /> On-Call Schedule
                                </h2>
                                <div className="month-selector flex items-center gap-3">
                                    <button className="btn inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ease-in-out gap-2 cursor-pointer bg-blue-600 border border-[#3a3d42] text-white ">
                                        <i className="fas fa-chevron-left" />
                                    </button>
                                    <span className='font-medium text-white'>April 2025</span>
                                    <button className="btn  inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ease-in-out gap-2 cursor-pointer bg-blue-600 border border-[#3a3d42] text-white">
                                        <i className="fas fa-chevron-right" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Performance Tab */}
                    {/* Documents Tab */}
                    <div className="profile-tab-content" id="documents">
                        <div className="doctor-card">
                            <div className="doctor-card-header">
                                <h2 className="doctor-card-title">
                                    <i className="fas fa-file-alt" /> Documents
                                </h2>
                                <button className="btn btn-sm btn-primary">
                                    <i className="fas fa-upload" /> Upload Document
                                </button>
                            </div>
                            <div className="document-filters">
                                <div className="document-search">
                                    <i className="fas fa-search" />
                                    <input type="text" placeholder="Search documents..." />
                                </div>
                                <div className="document-filter-buttons">
                                    <button className="btn btn-sm btn-outline active">All</button>
                                    <button className="btn btn-sm btn-outline">Licenses</button>
                                    <button className="btn btn-sm btn-outline">Certifications</button>
                                    <button className="btn btn-sm btn-outline">Personal</button>
                                </div>
                            </div>
                            <div className="document-list">
                                <div className="document-item">
                                    <div className="document-icon">
                                        <i className="fas fa-file-pdf" />
                                    </div>
                                    <div className="document-details">
                                        <h3>Medical License</h3>
                                        <p>State of Massachusetts Medical Board</p>
                                        <div className="document-meta">
                                            <span>
                                                <i className="fas fa-calendar-alt" /> Expires: Dec 31, 2026
                                            </span>
                                            <span>
                                                <i className="fas fa-clock" /> Uploaded: Jan 15, 2025
                                            </span>
                                        </div>
                                    </div>
                                    <div className="document-actions">
                                        <button className="action-btn">
                                            <i className="fas fa-eye" />
                                        </button>
                                        <button className="action-btn">
                                            <i className="fas fa-download" />
                                        </button>
                                        <button className="action-btn">
                                            <i className="fas fa-trash-alt" />
                                        </button>
                                    </div>
                                </div>
                                <div className="document-item">
                                    <div className="document-icon">
                                        <i className="fas fa-file-pdf" />
                                    </div>
                                    <div className="document-details">
                                        <h3>Board Certification</h3>
                                        <p>American Board of Internal Medicine</p>
                                        <div className="document-meta">
                                            <span>
                                                <i className="fas fa-calendar-alt" /> Expires: Aug 15, 2026
                                            </span>
                                            <span>
                                                <i className="fas fa-clock" /> Uploaded: Sep 10, 2024
                                            </span>
                                        </div>
                                    </div>
                                    <div className="document-actions">
                                        <button className="action-btn">
                                            <i className="fas fa-eye" />
                                        </button>
                                        <button className="action-btn">
                                            <i className="fas fa-download" />
                                        </button>
                                        <button className="action-btn">
                                            <i className="fas fa-trash-alt" />
                                        </button>
                                    </div>
                                </div>
                                <div className="document-item">
                                    <div className="document-icon">
                                        <i className="fas fa-file-pdf" />
                                    </div>
                                    <div className="document-details">
                                        <h3>Malpractice Insurance</h3>
                                        <p>MedPro Group</p>
                                        <div className="document-meta">
                                            <span>
                                                <i className="fas fa-calendar-alt" /> Expires: Mar 01, 2026
                                            </span>
                                            <span>
                                                <i className="fas fa-clock" /> Uploaded: Feb 15, 2025
                                            </span>
                                        </div>
                                    </div>
                                    <div className="document-actions">
                                        <button className="action-btn">
                                            <i className="fas fa-eye" />
                                        </button>
                                        <button className="action-btn">
                                            <i className="fas fa-download" />
                                        </button>
                                        <button className="action-btn">
                                            <i className="fas fa-trash-alt" />
                                        </button>
                                    </div>
                                </div>
                                <div className="document-item">
                                    <div className="document-icon">
                                        <i className="fas fa-file-image" />
                                    </div>
                                    <div className="document-details">
                                        <h3>ID Badge Photo</h3>
                                        <p>Hospital ID Department</p>
                                        <div className="document-meta">
                                            <span>
                                                <i className="fas fa-calendar-alt" /> Expires: N/A
                                            </span>
                                            <span>
                                                <i className="fas fa-clock" /> Uploaded: Jan 05, 2025
                                            </span>
                                        </div>
                                    </div>
                                    <div className="document-actions">
                                        <button className="action-btn">
                                            <i className="fas fa-eye" />
                                        </button>
                                        <button className="action-btn">
                                            <i className="fas fa-download" />
                                        </button>
                                        <button className="action-btn">
                                            <i className="fas fa-trash-alt" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>

    )
}
