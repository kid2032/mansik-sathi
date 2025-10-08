import React, { useContext } from 'react'
import ThemeContext from '../useContext/createContext'

export default function SingleDoctor() {
    const { minimize, lowPc } = useContext(ThemeContext)


    return (
        <div className={`  mt-20  font-inter bg-[#f0f7fd]  rounded-none relative z-0  overflow-x-hidden ${lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`}`}>
            <main className="m-5  lg:m-20 xl:mx-40">
                <div className="flex flex-col text-lg font-semibold space-y-10 lg:space-y-0 lg:flex-row lg:space-x-40 items-center md:items-start lg:justify-center">
                    <div className="group w-[240px] !lg:w-[400px] flex flex-col items-center transition ease-in-out duration-200">
                        <div className="relative w-[240px] lg:w-[400px] h-auto ">
                            <img
                                alt="Dr. Navin Chandra Gautam"
                                loading="lazy"
                                width={350}
                                height={428}
                                decoding="async"
                                data-nimg={1}
                                className="aspect-[350/428] w-full h-full "
                                src="https://cms.grandehospital.com/storage/Doctor/5/6399_Dr.NavinChandraGutam.jpg"
                                style={{ color: "transparent" }}
                            />
                        </div>
                        <div className="w-[240px] lg:w-[400px] -mt-10 bg-white z-30 p-5 rounded-md group-hover:-translate-y-2 transition ease-in-out duration-200 h-[110px]">
                            <div className="flex flex-col space-y-3 items-center">
                                <p className="capitalize text-[#18100f] text-base text-center font-semibold line-clamp-2">
                                    Dr. Navin Chandra Gautam
                                </p>
                                <div className="flex flex-wrap gap-2 justify-center">
                                    <p className="text-[#238751] font-semibold text-center text-lg line-clamp-2">
                                        Cardiac Surgery
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col space-y-5 text-left">
                        <div className="flex flex-col space-y-2">
                            <h4 className="text-sm font-semibold text-[#184861]">Department:</h4>
                            <p>Cardiac Surgery</p>
                        </div>
                        <div className="flex flex-col space-y-2">
                            <h4 className="text-sm font-semibold text-[#184861]">Designation:</h4>
                            <p>Consultant Cardiac Surgeon</p>
                        </div>
                        <div className="flex flex-col space-y-2">
                            <h4 className="text-sm font-semibold text-[#184861]">
                                Qualifications:
                            </h4>
                            <ul className="flex flex-col space-y-1">
                                <li>M.B.B.S.</li>
                                <li>M.D.</li>
                                <li>M.S. (Cardiovascular and Thoracic Surgery)</li>
                            </ul>
                        </div>
                        <div className="flex flex-col space-y-2">
                            <h4 className="text-sm font-semibold text-[#184861]">
                                Council Number:
                            </h4>
                            <p className="text-gray-800">2600</p>
                        </div>
                    </div>
                </div>
                <form action="#" className="mt-20 bg-white shadow-sm rounded-lg p-10">
                    <h2 className="mb-10 text-xl text-[#184861] font-semibold">
                        Book Appointment
                    </h2>
                    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        <div className="flex flex-col space-y-3">
                            <label htmlFor="full_name" className="flex items-center space-x-1">
                                <span>Full Name</span>
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="full_name"
                                placeholder="Full Name"
                                className="p-3 rounded-md border-2 border-[#e5e5e5] text-black focus:border-[#238751] undefined"
                                type="text"
                                defaultValue=""
                                name="full_name"
                            />
                        </div>
                        <div className="flex flex-col space-y-3">
                            <label htmlFor="phone_no" className="flex items-center space-x-1">
                                <span>Phone Number</span>
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="phone_no"
                                placeholder="Phone Number"
                                className="p-3 rounded-md border-2 border-[#e5e5e5] text-black focus:border-[#238751] undefined"
                                type="tel"
                                defaultValue=""
                                name="phone_no"
                            />
                        </div>
                        <div className="flex flex-col space-y-3">
                            <label htmlFor="email" className="flex items-center space-x-1">
                                <span>Email</span>
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="email"
                                placeholder="Email"
                                className="p-3 rounded-md border-2 border-[#e5e5e5] text-black focus:border-[#238751] undefined"
                                type="email"
                                defaultValue=""
                                name="email"
                            />
                        </div>
                        <div className="flex flex-col space-y-3">
                            <label htmlFor="address" className="flex items-center space-x-1">
                                <span>Address</span>
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="address"
                                placeholder="Address"
                                className="p-3 rounded-md border-2 border-[#e5e5e5] text-black focus:border-[#238751] focus:border-[#b1e7ca] outline-none"
                                type="text"
                                defaultValue=""
                                name="address"
                            />
                        </div>
                        <div className="flex flex-col space-y-3">
                            <label htmlFor="gender" className="flex items-center space-x-1">
                                <span>Gender</span>
                                <span className="text-red-500">*</span>
                            </label>{" "}
                            <select
                                name="gender"
                                id="gender"
                                className="border-2 border-[#e5e5e5] py-3 px-5 rounded-md bg-white !text-[#9CA4BE] focus:border-[#96e7bc] outline-none"
                            >
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div className="flex flex-col space-y-3">
                            <label htmlFor="age" className="flex items-center space-x-1">
                                <span>Age</span>
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="age"
                                min={1}
                                placeholder="Age"
                                className="p-3 rounded-md border-2 border-[#e5e5e5] text-black focus:border-[#238751]  xlPlus:!max-w-[150px] 2xl:!max-w-none outline-none focus:border-[#b1e7ca] "
                                type="number"
                                name="age"
                            />
                        </div>
                        <div className="flex flex-col space-y-3 w-full">
                            <label
                                htmlFor="appointment_date"
                                className="flex items-center space-x-1"
                            >
                                <span>Pick a Date</span>
                                <span className="text-red-500">*</span>
                            </label>
                            <div className="react-datepicker-wrapper">
                                <div className="react-datepicker__input-container">
                                    <input
                                        id="appointment_date"
                                        placeholder="Pick a Date"
                                        className="p-3 w-full rounded-md border-2 border-[#e5e5e5] focus:border-[#238751] "
                                        type="text"
                                        defaultValue=""
                                        name="appointment_date"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col space-y-3">
                            <label htmlFor="time" className="flex items-center space-x-1">
                                <span>Time</span>
                            </label>
                            <input
                                id="time"
                                placeholder="Time"
                                className="p-3 rounded-md border-2 border-[#e5e5e5] text-black focus:border-[#238751] undefined"
                                type="time"
                                defaultValue=""
                                name="time"
                            />
                        </div>
                    </div>
                    <div className="mt-6 flex flex-col space-y-3">
                        <label htmlFor="message" className="flex items-center space-x-1">
                            <span>Message</span>
                        </label>
                        <textarea
                            name="message"
                            id="message"
                            placeholder="Enter your message here..."
                            className="p-3 rounded-md border-2 text-black border-[#e5e5e5] focus:border-[#238751]"
                            defaultValue={""}
                        />
                    </div>
                    <button
                        type="submit"
                        className="uppercase py-3 px-10 bg-[#184861] text-white rounded-md hover:-translate-y-2 transition-all duration-200 ease-in-out mt-6"
                        disabled=""
                    >
                        Submit
                    </button>
                </form>
            </main>
        </div>
    )
}
