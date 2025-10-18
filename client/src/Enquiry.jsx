import React, { useEffect, useState } from 'react'
import { Button, Checkbox, Label, Textarea, TextInput } from "flowbite-react";
import axios from 'axios';
import {EnquiryList} from './enquiry/EnquiryList';
import { ToastContainer, toast } from 'react-toastify';
import Swal from 'sweetalert2/dist/sweetalert2.js'

export default function Enquiry() {

    let [formData,setFormData]=useState({
        name:"",
        email:"",
        phone:"",
        message:"",
        _id:""
    })
    

    let[viewData,setViewData]=useState([])

    let saveEnquiry=(e)=>{
        e.preventDefault()

    // let formData={
    //     name:e.target.name.value,
    //     email:e.target.email.value,
    //     phone:e.target.phone.value,
    //     message:e.target.message.value,
        
    //}
    if(formData._id){
        axios.put(`http://localhost:8020/api/website/enquiry/update/${formData._id}`,formData)
        .then((res)=>{
            console.log(res.data)
            toast.success("Enquiry Updated successfully")
            setFormData({
                name:"",
                email:"",
                phone:"",
                message:""
            })
            getAllEnquiry()
        })

    }
    else{
        axios.post( "http://localhost:8020/api/website/enquiry/insert",formData)  //CORS=cross origin error,when wanted to access different port no.  ,this shoule be solved by backend
        .then((res)=>{
            console.log(res.data);
            
            toast.success("Enquiry saved")
            
        
            setFormData({
                name:"",
                email:"",
                phone:"",
                message:""
            })
            getAllEnquiry()
        });
    
    }
    
    }

    let getAllEnquiry=()=>{
        axios.get("http://localhost:8020/api/website/enquiry/list",viewData)
        .then((res)=>{
            return res.data
        })
        .then((finalData)=>{
            if(finalData.status){
                setViewData(finalData.data)
            }
        })
    }
    let getValue=(e)=>{
        let inputName=e.target.name
        let inputValue=e.target.value
        let oldData={...formData}
        oldData[inputName]=inputValue
        setFormData(oldData)
    }
    console.log(formData)

    useEffect(()=>{          // it does mean this should occur when page loads 'first' 
        getAllEnquiry()
    },[])             //that blank arry [] is called 'place' = dependency
    return (
    <div >
        <ToastContainer/>
        <h1 className='text-[40px] text-center py-6 font-bold '>User Enquiry</h1> 

        <div className='grid grid-cols-[30%_auto] gap-10'>
            <div className='bg-gray-200 p-4 text-left'>
                <h2 className='text-[20px] text-center font-bold'>Enquiry Form</h2>
                    <form action="" onSubmit={saveEnquiry}>
                        <div className='py-3'>
                            <Label htmlFor="name" value="Your Name" />
                            <TextInput name='name' value={formData.name} onChange={getValue} type="text" placeholder="Enter your Name" required />
                        </div>
                        
                        <div className='py-3'>
                            <Label htmlFor="email" value="Your Email" />
                            <TextInput name='email'  value={formData.email} onChange={getValue}   type="email" placeholder="Enter your Email" required />
                        </div>
                        <div className='py-3'>
                            <Label htmlFor="phone" value="Your Phone" />
                            <TextInput  name='phone' value={formData.phone}  onChange={getValue}  type="text" placeholder="Enter your Phone" required />
                        </div>
                        <div className='py-3'>
                            <Label htmlFor="message" value="Your Message" />
                            <Textarea name='message'  value={formData.message}  onChange={getValue} placeholder="Enter your message..." required rows={4} />
                        </div>
                        <div className='py-3'>
                            <Button className='w-[100%]' type="submit">
                                {formData._id ? "Update" : "Save"}
                            </Button>
                        </div>
                    </form>
            </div>
            <EnquiryList Data={viewData} getAllEnquiry={getAllEnquiry} Swal={Swal} setFormData={setFormData}/>
            
        </div>

    </div>
    )
}



