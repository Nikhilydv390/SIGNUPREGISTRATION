import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const Signuptest = () => {
    const [data, setData] = useState({
        name:"",
        email:"",
        password:"",
    });

    const [user, setUser] = useState([]);
    const handleChange = (e) => {
const {name,value} = e.target;
setData({
    ...data,
    [name]:value
})
    };

    const handleSave = (e) => {
        e.preventDefault();
        const oldUsers = JSON.parse(localStorage.getItem("users")) || [];
        const newUsers = [...oldUsers, data];
        localStorage.setItem("users", JSON.stringify(newUsers));
        setUser(newUsers);
        console.log('user data', newUsers)
        toast.success("User data saved successfully!");
        setData({
            name:"",
            email:"",
            password:"",
        })
    }

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("users")) || [];
        setUser(data);
    })
  return (
    <div>
    <div style={{backgroundColor:"gray", width:"300px", height:"250px"}}>
      <h2>User Register Form</h2>
      <div style={{display:"flex",flexDirection:"column"}}>
      <input
      type='text'
      name='name'
      placeholder='Enter your name'
      value={data.name}
      onChange={handleChange}
      />
      <input
      type='email'
      name='email'
      placeholder='Enter your email'
      value={data.email}
      onChange={handleChange}
      />
      <input
      type='password'
      name='password'
      placeholder='Enter your password'
      value={data.password}
      onChange={handleChange}
      />
      </div>
      <button onClick={handleSave}>Save</button>
    </div>
    <div>
        <table>
            <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Password</th>
            </tr>
            </thead>
            <tbody>
                {user.map((u, i) => (
                <tr key={i}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.password}</td>
                </tr>
                 ))}
            </tbody>
        </table>
    </div>
    </div>
  );
}

export default Signuptest;
