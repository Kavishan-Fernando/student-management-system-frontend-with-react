import React, { useEffect, useState } from 'react'
import UserFormNew from './UserFormNew'
import UserTable from './UserTable'
import { useScrollTrigger } from '@mui/material'
import  Axios  from 'axios';


// const users = [
//   {name:'amal',
//     id:3
//     }
//     ];

function Users() {
  
  const [users,setUser] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  
  
  useEffect(()=>{
    getUsers();
  },[]);




  const getUsers = () =>{

    Axios.get('http://localhost:8080/api/v1/users')
      .then(response => {
        setUser(response.data || []);
         
      })
      .catch(error => {
        console.error("Axios Error : ",error);
      });
  }



const addUser =(data)=>{

  setSubmitted(true);

  const payload={
    id:data.id,
    name:data.name
  }

   Axios.post('http://localhost:8080/api/v1/users',payload)
      .then(() => {
        getUsers();
        setSubmitted(false);
         
      })
      .catch(error => {
        console.error("Axios Error : ",error);
      });
}


  return (
    <>
    
    <UserFormNew adduser={addUser} submitted={submitted}/>
    <UserTable rows={users}/>

    </>
    
  )
}

export default Users