import React, { useEffect, useReducer, useRef, useState } from 'react'
import ThemeContext from './createContext'
import axios from "axios"
export default function ThemeProvider({ children }) {
  const doctor = [
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221023031805797.jpg", "title": "Consultant General Physician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/7", "name": "Dr. Ajay Pradhan" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221023032146320.jpg", "title": "General Physician and Nephrologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/8", "name": "Dr. Mukunda Prasad Kafle" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221030041729642.jpg", "title": "General Physician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/9", "name": "Dr. Nikita Dwa" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20240721032025781.jpg", "title": "Consultant General Physician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/62", "name": "Dr.Sanjay Kumar Sah" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20240330102055832.jpg", "title": "General Physician and Diabetologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/66", "name": "Dr. Ajay Pradhan" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221020114628245.jpg", "title": "Senior Urologist and Kidney Transplant Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/6", "name": "Prof.Dr Uttam Kumar Sharma" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-2022103004314726.jpg", "title": "Urologist and Kidney Transplant Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/12", "name": "Dr. Manish Man Pradhan" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221030043538145.jpg", "title": "Orthopedic, Trauma, Arthroscopy & Joint Replacement Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/13", "name": "Prof. Dr. Deepak Prakash Mahara" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221030044026996.jpg", "title": "Orthopedic, Trauma, Arthroscopy & Joint Replacement Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/14", "name": "Prof. Dr. Arjun Prasad Lamichhane" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221030044313733.jpg", "title": "Orthopedic, Trauma, Arthroscopy & Joint Replacement Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/15", "name": "Dr. Sunil Singh Thapa" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221030044639388.jpg", "title": "GI & Hepatopancreatobiliary Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/16", "name": "Prof. Dr. Paleswan Joshi Lakhey" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221030050719695.jpg", "title": "GI, Hepatobiliary & Laparoscopic Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/18", "name": "Assoc. Prof. Dr. Prasan Bir Singh Kansakar" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221030050915377.jpg", "title": "GI, Hepatobiliary & Laparoscopic Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/19", "name": "Assoc. Prof. Dr. Bikal Ghimire" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221030051905941.png", "title": "Neurosurgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/21", "name": "Dr Amit Pradhanang" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221030052634303.png", "title": "Neurosurgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/22", "name": "Assoc.Prof.Dr. Binod Rajbhandari" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20241204120338569.jpg", "title": "Consultant Neuro Physician & General Physician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/74", "name": "Dr.Sunil Koirala" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20241216052623769.png", "title": "General Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/75", "name": "Dr.Sushil Gyawali" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20250126113605819.jpg", "title": "General Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/76", "name": "Dr.Bijan Shrestha" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-2022091811394337.jpg", "title": "Gynecologist & Obstetrician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/5", "name": "Dr Chanda Shrivastava" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101042728377.jpg", "title": "Gynecologist & Obstetrician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/37", "name": "Prof. Dr. Kesang Diki Bista" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-202211010428202.jpg", "title": "Gynecologist & Obstetrician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/38", "name": "Dr. Lata Bajarcharya" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101043934109.jpg", "title": "Gynecologist & Obstetrician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/39", "name": "Dr. Punya Poudel" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101044210890.png", "title": "Gynecologist & Obstetrician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/40", "name": "Dr. Sunita Bajracharya" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-2022110105493988.jpg", "title": "Consultant Gastroenterologist and General Physician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/58", "name": "Dr. Anurag Jha" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20250424122856949.jpg", "title": "Senior Gastroenterologist & Physician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/79", "name": "Prof.Dr.Bidhan Nidhi Paudel" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101041314435.jpg", "title": "ENT Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/25", "name": "Prof. Dr. Hari Bhattrai" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101041434209.jpg", "title": "ENT Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/26", "name": "Prof. Dr. Bibhu Pradhan" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101041537118.jpg", "title": "ENT Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/27", "name": "Dr. B.B Singh" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101041628466.jpg", "title": "ENT Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/28", "name": "Prof. Dr. Pabina Rayamajhi" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101041731506.jpg", "title": "ENT Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/29", "name": "Assoc. Prof. Dr. Urmila Gurung" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-2022110105531596.jpg", "title": "ENT Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/59", "name": "Dr. Property Bhandari" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20240418023601859.jpg", "title": "Consultant ENT Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/68", "name": "Dr.Chetana Pathak" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20240418023744211.png", "title": "ENT ,Head and Neck Onco Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/69", "name": "dr.Rishikesh Thakur" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-2022103005275739.jpg", "title": "Psychiatrist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/23", "name": "Dr. Pawan Sharma" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20231029010759998.jpeg", "title": "Consultant Psychiatrist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/60", "name": "Dr.Bastabika Neupane" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101050155340.jpg", "title": "Anesthesiologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/49", "name": "Prof. Dr. Jejunath Pokhrel" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101050314124.jpg", "title": "Anesthesiologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/50", "name": "Dr. Amit Sharma Bhattarai" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20241204112957900.jpg", "title": "Thoracic, Vascular, Breast & Thyroid Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/30", "name": "Dr. Ranjan Sapkota" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101041957113.jpg", "title": "Thoracic, Vascular, Breast & Thyroid Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/31", "name": "Dr. Akriti Sharma" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101042425273.jpg", "title": "Pediatric Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/35", "name": "Prof. Dr. Rameshwor Prasad Pokharel" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20250321012519351.png", "title": "MBBS, MD in Pediatrics (KU)", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/77", "name": "Dr.Jyoti Kumari Sharma" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20250326023303364.jpg", "title": "Senior Consultant Pediatrician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/78", "name": "Dr.Bimal Lal Karn" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101054326460.jpg", "title": "Pain Specialist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/56", "name": "Dr. Tirtha Raj Bhandari" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-2024072604432575.jpeg", "title": "Nephrologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/46", "name": "Dr. Upendra Joshi" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101044445526.jpg", "title": "Radiologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/42", "name": "Dr. Bhawani Yadab" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101044621643.jpg", "title": "Radiologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/43", "name": "Dr. Prajwal Dahal" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101044742654.jpg", "title": "Radiologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/44", "name": "Dr. Saubhagya Dhakal" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101042056475.jpg", "title": "Cardiologist / Physician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/32", "name": "Dr. Kartikesh Kumar Thakur" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101042155907.jpg", "title": "Cardiologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/33", "name": "Dr. Rajaram Khanal" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101042242331.jpg", "title": "Cardiologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/34", "name": "Dr. Rakesh Bahadur Adhikari" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221030042920232.jpg", "title": "Chest Physician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/11", "name": "Dr. Mohan Kumar Prasai" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20241204114737387.jpg", "title": "Senior Consultant Pulmonologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/72", "name": "Prof.Dr.Brajendra Srivastava" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20241204115143648.png", "title": "Consultant Pulmonologist and General Physician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/73", "name": "Dr.Ravi Mahat" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-2022110105052745.jpg", "title": "Critical Care Consultant", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/52", "name": "Dr. Amit Sharma Bhattarai" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101045137388.jpg", "title": "Dermatologist & Venerologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/45", "name": "Dr. Sanjita Ghimire" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101051504240.png", "title": "Dermatologist & Venerologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/57", "name": "Dr. Deepak Kumar Aryal" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101050646797.jpg", "title": "Physiotherapist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/53", "name": "Dr. Prayoush Neupane" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20240630032441826.jfif", "title": "Consultant Opthalmologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/71", "name": "Dr.Ashwin Thakali" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101050859497.jpg", "title": "Audiology & Speech Language Therapy", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/55", "name": "Mr. Anil Kumar Adhikary" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101050104147.jpg", "title": "Oncologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/48", "name": "Dr. Khagendra Raj Devkota" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20221101041131487.jpg", "title": "Plastic & Reconstructive Surgeon", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/24", "name": "Prof. Dr. Peeyush Dahal" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20240417010925771.jpeg", "title": "Consultant Haematologist", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/67", "name": "Dr.Niraj Kumar Singh" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20231110124413966.jpg", "title": "Senior Dietician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/63", "name": "Ms.Nani Shova Shakya" },
    { "image": "https://www.chirayuhospital.com.np/uploads/doctors//Thumb-doctor-20231110124514551.jpg", "title": "Senior Dietician", "link": "https://www.chirayuhospital.com.np/chirayu/doctors/show-detail/64", "name": "Rashmi Bajimaya Shrestha" }
  ]
  // useEffect(() => {
  //   const uniqueTitles = Array.from(
  //     new Set(doctor.map((doc) => doc.title))
  //   ).sort();

  //   console.log(uniqueTitles);

  // }, [])
  const [minimize, setminimize] = useState(false)
  const [lowPc, setlowPc] = useState(() => window.innerWidth <= 800);
  const [DemiPc, setDemiPc] = useState(() => window.innerWidth <= 1282)
  const [hovermose, sethovermose] = useState("")
  const [replyTo, setreplyTo] = useState("")
  const [ShowTaskOption, setShowTaskOption] = useState("")
  const [timestamp, settimestamp] = useState("")
  const [chatdetail, setchatdetail] = useState([])
  const [profileUser, setprofileUser] = useState([])
  const [chattypingMessage, setchattypingMessage] = useState(false)

  const [state, dispatch] = useReducer(reducer, {
    search: "",
    currentPage: 1,
    doctorsPerPage: 8, chatmessage: "",
    doctor: doctor, filteredDoctors: doctor, doctorsearch: "",
    user_name: "", user_email: "", user_password: "", user_cpassword: "", user_checkbox: false,
    showEmoji: false, isDotChatOpen: false, messagedUser: []

  })

  function reducer(state, action) {
    switch (action.type) {
      case "Search": {
        return {
          ...state,

        }

      }
      case "handleSearchChange": {
        return {
          ...state,
          search: action.nextvalue,

        }

      }


      case "handledoctorSearchChange": {
        return {
          ...state,
          doctorsearch: action.nextvalue,

        }

      }
      case "searchDoctor":
        return {
          ...state,
          filteredDoctors: state.doctor.filter((doc) =>
            doc.name.toLowerCase().includes(state.doctorsearch.toLowerCase())
          ),
        }
      case "categorizedDoctor":
        return {
          ...state,
          filteredDoctors: action.category === "All"
            ? state.doctor
            : state.doctor.filter((doc) =>
              doc.title.toLowerCase() === action.category.toLowerCase()
            ),
        };

      case "setPage":
        return {
          ...state,
          currentPage: action.page,
        };

      case "handleUserRegisterFormChange": {
        return {
          ...state,
          // user_name: action.username,
          // user_email:action.useremail,
          // user_password:action.userpassword,
          // user_cpassword:action.usercpassword,
          [action.field]: action.value


        }

      }
      case "handleUserLoginFormChange": {
        return {
          ...state,

          user_email: action.useremail,
          user_password: action.userpassword,

          user_checkbox: action.usercheckbox

        }

      }

      case "handleChatMessageChange": {
        return {
          ...state,
          chatmessage: action.nextvalue,

        }

      }
      case "showEmojihandle": {
        return {
          ...state,
          showEmoji: !state.showEmoji,

        }

      }
      case "showisDotChatOpen": {
        return {
          ...state,
          isDotChatOpen: !state.isDotChatOpen,

        }

      }

      case "setallDisplayeduser": {
        return {
          ...state,
          messagedUser: action.nextvalue,

        }

      }



    }
  }
  useEffect(() => {
    const checkScreenSize = () => {
      setlowPc(window.innerWidth <= 800);
    };


    checkScreenSize();

    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);
  const MinimizeSidebar = () => {
    setminimize(!minimize)
  }
  useEffect(() => {
    const checkScreenSize = () => {
      setDemiPc(window.innerWidth <= 1282);
    };


    checkScreenSize();

    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);


  useEffect(() => {
  }, [lowPc]);
  const convertTimestamp = (timestamp) => {
    const date = new Date(timestamp * 1000);

    // Format the date to your desired format
    const formattedDate = date.toLocaleString('en-US', {
      weekday: 'long',    // e.g., "Monday"
      year: 'numeric',    // e.g., "2024"
      month: 'long',      // e.g., "September"
      day: 'numeric',     // e.g., "21"
      hour: '2-digit',    // e.g., "12"
      minute: '2-digit',  // e.g., "59"
      second: '2-digit',  // optional, e.g., "59"
      hour12: true        // 12-hour clock (AM/PM)
    });
    return formattedDate;
  }

  function ShowBurger(k) {

    if (ShowTaskOption.length > 0) {
      setShowTaskOption("")

    }

    setShowTaskOption(k + 1)
    // dispatch({ type: "showisDotChatOpen" })
  }

  function Scroll() {

    // dispatch({ type: "showisDotChatOpen" })
    sethovermose("")
    // setshowEmoji("")
  }

  function getRelativeTime(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (seconds < 60) return "just now";
    if (minutes < 60) return `${minutes} minutes ago`;
    if (hours < 24) return `${hours} hours ago`;
    return `${days} days ago`;
  }

  const SendMessage = async (id) => {
    try {
      const res = await axios.post("http://localhost:5000/chat/writemessage/" + id.toString(), {
        message: state.chatmessage, reply: ""
      }, {
        withCredentials: true,
      });
      if (res.status == 200) {
        dispatch({ type: 'handleChatMessageChange', nextvalue: '' });

      }
      alert("message added")
    } catch (err) {
      console.error("Error fetching:", err);
    }
  };


  return (
    <ThemeContext.Provider value={{
      getRelativeTime, SendMessage, chattypingMessage, setchattypingMessage, chatdetail, setchatdetail,
      state, dispatch, minimize, MinimizeSidebar, setminimize, lowPc, profileUser, setprofileUser,
      setlowPc, convertTimestamp, DemiPc, Scroll, ShowBurger, timestamp, settimestamp, ShowTaskOption, setShowTaskOption, replyTo, setreplyTo
      , hovermose, sethovermose
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

// const PortfolioContext = () => {
//   return useContext(ThemeContext)
// }

// export { PortfolioContext };

