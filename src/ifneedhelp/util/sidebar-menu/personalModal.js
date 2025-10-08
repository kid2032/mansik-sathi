import React from 'react';

export default function DoctorPersonalInformationmodal(props) {
  const { personalModal, setpersonalModal } = props;

  return (
    <div className='bg-black bg-opacity-50 inset-0 fixed w-full h-full top-0 left-0 z-50'>
      <div className='bg-white transition-all transition-discrete rounded-2xl border-none w-180 h-auto max-h-[660px] min-h-[500px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>
        <div>
          <button
            onClick={() => setpersonalModal('')}
            className='rounded-full w-8 h-8 text-center text-bold text-sm text-white border-none absolute top-2 right-2 bg-black font-bold'>
            X
          </button>
        </div>
        {personalModal === "personal" ? (
          <div className='p-10' style={{ height: 'inherit' }}>
            <div className='overflow-y-auto flex-col max-h-[400px] overflow-x-hidden h-full'>
              <div className='p-6 bg-white rounded-2xl shadow-lg w-full max-w-lg mx-auto'>
                <h2 className='text-xl font-semibold mb-4 text-gray-800'>Doctor Profile</h2>
                <form className='space-y-4'>
                  {/* Full Name */}
                  <div>
                    <input
                      type='text'
                      id='fullName'
                      name='fullName'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Full Name (e.g. Dr. Sarah Elizabeth Johnson)'
                    />
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <input
                      type='date'
                      id='dob'
                      name='dob'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Date of Birth'
                    />
                  </div>

                  {/* Gender */}
                  <div>
                    <select
                      id='gender'
                      name='gender'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Gender'>
                      <option value=''>Select Gender</option>
                      <option value='female'>Female</option>
                      <option value='male'>Male</option>
                      <option value='other'>Other</option>
                    </select>
                  </div>

                  {/* Blood Group */}
                  <div>
                    <input
                      type='text'
                      id='bloodGroup'
                      name='bloodGroup'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Blood Group (e.g. O+)'
                    />
                  </div>

                  {/* Nationality */}
                  <div>
                    <input
                      type='text'
                      id='nationality'
                      name='nationality'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Nationality'
                    />
                  </div>

                  {/* Languages */}
                  <div>
                    <input
                      type='text'
                      id='languages'
                      name='languages'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Languages Spoken'
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <input
                      type='text'
                      id='address'
                      name='address'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Address'
                    />
                  </div>

                  {/* Emergency Contact */}
                  <div>
                    <input
                      type='text'
                      id='emergencyContact'
                      name='emergencyContact'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Emergency Contact Number'
                    />
                  </div>

                  {/* Buttons */}
                  <div className='flex justify-end space-x-3 pt-2'>
                    <button
                      onClick={() => setpersonalModal('')}
                      type='button'
                      className='px-4 py-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200'>
                      Cancel
                    </button>
                    <button
                      type='submit'
                      className='px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700'>
                      Save
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        ) : (
          <div className='p-10' style={{ height: 'inherit' }}>
            <div className='overflow-y-auto flex-col max-h-[400px] overflow-x-hidden h-full'>
              <div className='p-6 bg-white rounded-2xl shadow-lg w-full max-w-lg mx-auto'>
                <h2 className='text-xl font-semibold mb-4 text-gray-800'>Department Information</h2>
                <form className='space-y-4'>
                  {/* Department */}
                  <div>
                    <input
                      type='text'
                      id='department'
                      name='department'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Department (e.g. Cardiology)'
                    />
                  </div>

                  {/* Position */}
                  <div>
                    <input
                      type='text'
                      id='position'
                      name='position'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Position (e.g. Senior Consultant)'
                    />
                  </div>

                  {/* Join Date */}
                  <div>
                    <input
                      type='date'
                      id='joinDate'
                      name='joinDate'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Join Date'
                    />
                  </div>

                  {/* Employee ID */}
                  <div>
                    <input
                      type='text'
                      id='employeeId'
                      name='employeeId'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Employee ID (e.g. DOC-10023)'
                    />
                  </div>

                  {/* Specialization */}
                  <div>
                    <input
                      type='text'
                      id='specialization'
                      name='specialization'
                      className='w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm'
                      placeholder='Specialization (e.g. Interventional Cardiology, Cardiac Electrophysiology)'
                    />
                  </div>

                  {/* Buttons */}
                  <div className='flex justify-end space-x-3 pt-2'>
                    <button
                      onClick={() => setpersonalModal('')}
                      type='button'
                      className='px-4 py-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200'>
                      Cancel
                    </button>
                    <button
                      type='submit'
                      className='px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700'>
                      Save
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
