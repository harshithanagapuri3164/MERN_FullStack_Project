import React from 'react'
import { Table } from "flowbite-react";
import { toast, ToastContainer } from 'react-toastify';
import axios from 'axios';

export  function EnquiryList({Data,getAllEnquiry,Swal,setFormData}) {
    let deleteRow=(delid)=>{

        Swal.fire({
            title: "Do you want to save the changes?",
                showDenyButton: true,
                showCancelButton: true,
                confirmButtonText: "Delete",
    
        }).then((result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isConfirmed) {
                axios.delete(`http://localhost:8020/api/website/enquiry/delete/${delid}`)
                    .then((res)=>{
                    getAllEnquiry()
                    toast.success("Enquiry Deleted successfully...")
            
        })

                
            } else if (result.isDenied) {
                Swal.fire("Changes are not saved", "", "info");
            }
            });

        
    }

    let editRow=(editid)=>{
        axios.get(`http://localhost:8020/api/website/enquiry/single/${editid}`)
        .then((res)=>{
            let data=res.data
            setFormData(data.enquiry)
        })
    }
return (
    

        <div  className='bg-gray-200 p-4'>
            
            <h2 className='text-[20px] text-center font-bold mb-4'>Enquiry List</h2>
            <div className="overflow-x-auto">
        <Table>
        <Table.Head>
            <Table.HeadCell>Sr no</Table.HeadCell>
            <Table.HeadCell>Name</Table.HeadCell>
            <Table.HeadCell>Email</Table.HeadCell>
            <Table.HeadCell>Phone</Table.HeadCell>
            <Table.HeadCell>Message</Table.HeadCell>

            <Table.HeadCell>
            Delete
        </Table.HeadCell>
        <Table.HeadCell>
            Edit
        </Table.HeadCell>
        </Table.Head>
        
        <Table.Body className="divide-y">
            {
                Data.length>=1 ?
                Data.map((items,index)=>{
                    return (
                    <Table.Row key={index} className='bg-white dark:border-gray-700 dark:bg-gray-800'>
                        <Table.Cell>{index+1}</Table.Cell>
                        <Table.Cell>{items.name}</Table.Cell>
                        <Table.Cell>{items.email}</Table.Cell>
                        <Table.Cell>{items.phone}</Table.Cell>
                        <Table.Cell>{items.message}</Table.Cell>
                        <Table.Cell>
                            <button onClick={()=>{deleteRow(items._id)}} className='bg-red-500 text-white px-4 py-2 rounded-md'>Delete</button>
                        </Table.Cell>
                        <Table.Cell>
                            <button onClick={()=>{editRow(items._id)}} className='bg-blue-500 text-white px-4 py-2 rounded-md'>Edit</button>
                        </Table.Cell>
                    </Table.Row>
                )
                })
                :
                <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <Table.Cell colSpan={7} className='text-center'>No Data Found</Table.Cell>
                </Table.Row>
            }
            
        </Table.Body>
        </Table>
    </div>
            </div>
    )
}

