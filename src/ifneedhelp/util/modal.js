import React from 'react'


export default function DoctorQualificationmodal(props) {
  let { qualificationModal,setqualificationModal } = props
  return (
    <div  className='bg-black bg-opacity-50 inset-0  fixed w-full h-full top-0 left-0 z-50'>
      <div  className='bg-white transition-all transition-discrete rounded-2xl border-none w-180 h-auto max-h-[660px] min-h-[500px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 '>
        <div>
          <button onClick={() => setqualificationModal('')} className='rounded-full w-8 h-8 text-center   text-bold text-sm text-white border-none absolute top-2 right-2 bg-black font-bold'>X</button>
        </div>
        <div className='p-10' style={{ height: "inherit" }}>

        
        {
          qualificationModal === "AddExperience"?
          
          <div className='overflow-y-auto flex-col max-h-[400px] w-full overflow-x-hidden h-full' >
          <div className="p-6 bg-white rounded-2xl shadow-lg w-full max-w-lg mx-auto">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Add Experience</h2>
            <form className="space-y-4">
              {/* College Name */}
              <div>
                <label
                  htmlFor="college"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Hospital Name
                </label>
                <input
                  type="text"
                  id="college"
                  name="college"
                  className="w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm"
                  placeholder="Enter your hospital name"
                />
              </div>
              {/* Start Date */}
              <div>
                <label
                  htmlFor="startDate"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Start Date
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  className="w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm"
                />
              </div>
              {/* End Date */}
              <div>
                <label
                  htmlFor="endDate"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  End Date
                </label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  className="w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm"
                />
              </div>
              {/* Description */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  className="w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm resize-none"
                  placeholder="Write a short description"
                  defaultValue={""}
                />
              </div>
              {/* Buttons */}
              <div className="flex justify-end space-x-3 pt-2">
                <button onClick={() => setqualificationModal('')}
                  type="button"
                  className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>

        </div>

          :

          <div className='overflow-y-auto flex-col max-h-[400px] overflow-x-hidden h-full' >
          <div className="p-6 bg-white rounded-2xl shadow-lg w-full max-w-lg mx-auto">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Add Education</h2>
            <form className="space-y-4">
              {/* College Name */}
              <div>
                <label
                  htmlFor="college"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Institute Name
                </label>
                <input
                  type="text"
                  id="college"
                  name="college"
                  className="w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm"
                  placeholder="Enter your college name"
                />
              </div>
              {/* Start Date */}
              <div>
                <label
                  htmlFor="startDate"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Start Date
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  className="w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm"
                />
              </div>
              {/* End Date */}
              <div>
                <label
                  htmlFor="endDate"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  End Date
                </label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  className="w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm"
                />
              </div>
              {/* Description */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  className="w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 text-sm p-2.5 shadow-sm resize-none"
                  placeholder="Write a short description"
                  defaultValue={""}
                />
              </div>
              {/* Buttons */}
              <div className="flex justify-end space-x-3 pt-2">
                <button onClick={() => setqualificationModal('')}
                  type="button"
                  className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>

        </div>

        }
        </div>
      </div>
    </div>


  )
}
