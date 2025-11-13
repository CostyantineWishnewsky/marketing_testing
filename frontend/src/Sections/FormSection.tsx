import './FormSection.css';
import FormSectionProps from '../Props/FormSectionProps';

// import React, {useEffect, useState} from "react"
// import axios from 'axios';

// import React, { useEffect, useState } from "react";
import { initCsrf, getCookie} from "./csrf";
import React, { useEffect, useState, ChangeEvent, FormEvent } from "react";


// function FormSection(props:FormSectionProps) {
// function FormSection(props:FormSectionProps) {
//   const [formData, setFormData] = useState({
//     email:"",
//     message:"",
//     // email:"email1@gmail.com",
//     // message:"1234",
//   })

//   let token = ''
//   // let token=useState('')

//   // useEffect(() => {
//   //   const getCSRFToken = async () => {
//   //     try {
//   //       const response = await axios.get(props.csrfRoute);
//   //       // axios.defaults.headers.post['X-CSRF-Token'] = response.data.csrfToken;
        
//   //       token=response.data.csrfToken
//   //       console.log(token)
//   //       // setFieldValue(token.target.value);
//   //       // token=setState({'token':token})
//   //     } catch (error) {
//   //       console.error('Error fetching CSRF token:', error);
//   //     }
//   //     // const response = await axios.get('/api/csrf-token');
      
//   //   };
//   //   getCSRFToken()
  
//   // },[])
//   // useEffect(() =>{
//   //   fetch(props.csrfRoute,{method:"GET",headers:{
//   //   }})
//   //   .then(response => {
//   //     if (!response.ok) {
//   //       throw new Error(`HTTP error! status: ${response.status}`);
//   //     }

//   //     // console.log(response.json()['csrfToken'])
     
//   //     return response.json()
//   //     // return response.json();
//   //   })
//   //   .then(data => {
//   //     token=data
//   //     console.log(token)
//   //   })
//   //   // .then(data => {
//   //   //   // console.log(data[['csrfToken']])
//   //   // })
//   //   .catch(error => console.error('Error:', error));
//   // })


//   const handleChange = (e:any) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     })
//   }

//   const handleSubmit = (e:any) => {
//     e.preventDefault();
//     const userData = {
//       // csrfmiddlewaretoken:token,
//       email: formData.email,
//       message: formData.message
//     };

//     // let headers={
//     //   'X-CSRFToken': token
//     // }
//     // axios.defaults.xsrfHeaderName = "X-CSRFToken";
//     // axios.defaults.xsrfCookieName = getCSRFToken();
//     // axios.post("http://localhost:8000", userData)
//     // axios.post(props.routeTo, userData.{
//     //   headers:headers
//     // })
//     // axios.post(props.routeTo, userData)
//     // console.log(token)
//     // axios.post(props.routeTo, userData,{
//     //     // headers:{
//     //     //   'X-CSRF-Token':token,
//     //     //   // 'x-csrftoken': token,
//     //     //   // 'X-CSRFToken':token,
//     //     //   // // 'X-CSRFToken': token,
//     //     //   // 'Content-Type': 'application/x-www-form-urlencoded'
//     //     // }
//     //   })
//     //   .then((response) => {
//     //     console.log(response.status, response.data.token);
//     //   })
//     //   .catch((error) => {
//     //     console.error("Error:", error);
//     //   });
//     fetch(props.routeTo,{method:"POST",headers:{
//       "Content-Type":"application/json",
//       "X-CSRF-Token":token,
//     },
//     body:JSON.stringify(userData)})
//     .then(response => {
//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }
//       return response.json();
//     })
//     .then(data => console.log(data))
//     .catch(error => console.error('Error:', error));
//   };


//   return (
//     <section className="form-section">
//         <div className="form-section-info">
//           <div className="form-section-title">
//             Interesting?
//           </div>
//           <div className="form-section-sub-title">
//             Submit for news
//           </div>
//         </div>
//         {/* <form onSubmit={handleSubmit} className="form-form"> */}
//         <form action={props.routeTo} method='POST' className="form-form">
//           <div className="form-field">
//             <label htmlFor="email" className="form-label">
//                 Email:
//               </label>
//               <input name="email" type="email" className="form-text-input" value={formData.email} onChange={handleChange} placeholder="Enter Your email" required/>
//             </div>
            
//             <textarea  name="message" className="form-text-area" value={formData.message} onChange={handleChange} placeholder="You can write Your message" required>

//             </textarea>
//             <input className="form-button" type="submit" value="Send" />
//                 {/* Send
//             </input> */}
//             {/* <button className="form-button" type="submit" >
//                 Send
//             </button> */}

//         </form>
//     </section>
//   );
// }
interface FormData {
  email: string;
  message:string;
}


// function FormSection(props:FormSectionProps) {
// const FormSection: React.FC = (props:FormSectionProps) => {
function FormSection(props:FormSectionProps){
  const [formData, setFormData] = useState<FormData>({ email: "",message:"" });

  useEffect(() => {
    initCsrf(); // fetch CSRF cookie on component mount
  }, []);

  // const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
  //   setFormData({
  //     ...formData,
  //     [e.target.name]: e.target.value,
  //   });
  // };
  // csrf
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const csrftoken = getCookie("csrftoken");
    if (!csrftoken) {
      console.error("CSRF token not found!");
      return;
    }

    // const response = await fetch("http://localhost:8000/api/submit/", {
    const response = await fetch("http://localhost:8000/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "X-CSRFToken": csrftoken,
      },
      body: new URLSearchParams({'message':formData.message,'email':formData.email}).toString(),
      credentials: "include",
    });

    const data = await response.json();
    console.log("Response:", data);
  };
  


  return (
    <section className="form-section">
        <div className="form-section-info">
          <div className="form-section-title">
            Interesting?
          </div>
          <div className="form-section-sub-title">
            Submit for news
          </div>
        </div>
        {/* <form onSubmit={handleSubmit} className="form-form"> */}
        {/* <form action={props.routeTo} method='POST' className="form-form"> */}
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="email" className="form-label">
                Email:
              </label>
              <input name="email" type="email" className="form-text-input" value={formData.email} onChange={handleChange} placeholder="Enter Your email" required/>
            </div>
            
            {/* <textarea  name="message" className="form-text-area" value={formData.message} onChange={handleChange} placeholder="You can write Your message" required>

            </textarea> */}
                    <textarea
                name="message"
                placeholder="Your message"
                value={formData.message}
                onChange={handleChange}
              />
            <input className="form-button" type="submit" value="Send" />
                {/* Send
            </input> */}
            {/* <button className="form-button" type="submit" >
                Send
            </button> */}

        </form>
    </section>
  );

  
}

// function getCookie(name:string) {
//   let cookieValue = null;
//   if (document.cookie && document.cookie !== "") {
//     const cookies = document.cookie.split(";");
//     for (let cookie of cookies) {
//       cookie = cookie.trim();
//       if (cookie.startsWith(name + "=")) {
//         cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
//         break;
//       }
//     }
//   }
//   return cookieValue;
// }


export default FormSection;
