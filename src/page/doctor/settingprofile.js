import React, { useContext, useState } from 'react'
import ThemeContext from '../../useContext/createContext'

export default function Settingprofile() {
    const { minimize, lowPc } = useContext(ThemeContext)

    const [profile, setProfile] = useState({
        specialization: 'Cardiologist',
        boardCertified: true,
        position: 'Senior Consultant',
        experience: '15+ Years',
        email: 'sarah.johnson@hospitronix.com',
        phone: '+1 (555) 123-4567',
        status: 'Active',
    })

    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setProfile(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handlePasswordChange = (e) => {
        const { name, value } = e.target
        setPasswords(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSaveProfile = () => {
        // Call your API to update professional info
        console.log('Updated profile:', profile)
    }

    const handleSavePassword = () => {
        if (passwords.newPassword !== passwords.confirmPassword) {
            alert('New password and confirmation do not match!')
            return
        }
        // Call your API to update password
        console.log('Password change:', passwords)
    }

    return (
        <div
            className={`mt-20 px-6 rounded-none relative z-0 grid overflow-x-hidden ${
                lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`
            }`}
        >
            <section id="system-settings" className="content-section active block animate-fadeIn ">
                <div className="doctor-header flex bg-[#2d2d2d] justify-between items-center mb-5 p-4 rounded-lg shadow-md">
                    <h1 className='m-0 text-2xl font-bold text-white'>System Settings</h1>
                </div>

                {/* Professional Information */}
                <div className="doctor-card bg-[#2d2d2d] rounded-lg shadow-md p-5 mb-5">
                    <h2 className="text-lg font-bold text-white mb-3">Professional Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className='block mb-2 text-white'>Specialization</label>
                            <input
                                type="text"
                                name="specialization"
                                value={profile.specialization}
                                onChange={handleChange}
                                className="w-full px-3 py-2 bg-[#252a30] border border-[#3a3d42] rounded text-white"
                            />
                        </div>
                        <div className="flex items-center mt-6">
                            <input
                                type="checkbox"
                                name="boardCertified"
                                checked={profile.boardCertified}
                                onChange={handleChange}
                                className="mr-2 accent-blue-500"
                            />
                            <label className="text-white">Board Certified</label>
                        </div>
                        <div>
                            <label className='block mb-2 text-white'>Position</label>
                            <input
                                type="text"
                                name="position"
                                value={profile.position}
                                onChange={handleChange}
                                className="w-full px-3 py-2 bg-[#252a30] border border-[#3a3d42] rounded text-white"
                            />
                        </div>
                        <div>
                            <label className='block mb-2 text-white'>Experience</label>
                            <input
                                type="text"
                                name="experience"
                                value={profile.experience}
                                onChange={handleChange}
                                className="w-full px-3 py-2 bg-[#252a30] border border-[#3a3d42] rounded text-white"
                            />
                        </div>
                        <div>
                            <label className='block mb-2 text-white'>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={profile.email}
                                onChange={handleChange}
                                className="w-full px-3 py-2 bg-[#252a30] border border-[#3a3d42] rounded text-white"
                            />
                        </div>
                        <div>
                            <label className='block mb-2 text-white'>Phone</label>
                            <input
                                type="text"
                                name="phone"
                                value={profile.phone}
                                onChange={handleChange}
                                className="w-full px-3 py-2 bg-[#252a30] border border-[#3a3d42] rounded text-white"
                            />
                        </div>
                    </div>
                    <div className="mt-4">
                        <label className='block mb-2 text-white'>Status</label>
                        <select
                            name="status"
                            value={profile.status}
                            onChange={handleChange}
                            className="w-full px-3 py-2 bg-[#252a30] border border-[#3a3d42] rounded text-white"
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>
                    <button
                        onClick={handleSaveProfile}
                        className="mt-4 bg-blue-500 text-white px-5 py-2 rounded-md hover:bg-blue-600 transition"
                    >
                        Save Professional Info
                    </button>
                </div>

                {/* Security Settings */}
                <div className="doctor-card bg-[#2d2d2d] rounded-lg shadow-md p-5 mb-5">
                    <h2 className="text-lg font-bold text-white mb-3">Security Settings</h2>
                    <div className="settings-form">
                        <div className="form-group mb-5">
                            <label className='block mb-2 text-white'>Change Password</label>
                            <input
                                type="password"
                                name="currentPassword"
                                value={passwords.currentPassword}
                                onChange={handlePasswordChange}
                                className="form-control w-full px-3 py-2 mb-2 bg-[#252a30] border border-[#3a3d42] rounded text-white"
                                placeholder="Current Password"
                            />
                            <input
                                type="password"
                                name="newPassword"
                                value={passwords.newPassword}
                                onChange={handlePasswordChange}
                                className="form-control w-full px-3 py-2 mb-2 bg-[#252a30] border border-[#3a3d42] rounded text-white"
                                placeholder="New Password"
                            />
                            <input
                                type="password"
                                name="confirmPassword"
                                value={passwords.confirmPassword}
                                onChange={handlePasswordChange}
                                className="form-control w-full px-3 py-2 mb-2 bg-[#252a30] border border-[#3a3d42] rounded text-white"
                                placeholder="Confirm New Password"
                            />
                        </div>
                        <button
                            onClick={handleSavePassword}
                            className="bg-blue-500 text-white px-5 py-2 rounded-md hover:bg-blue-600 transition"
                        >
                            Save Password
                        </button>
                    </div>
                </div>
            </section>
        </div>
    )
}
