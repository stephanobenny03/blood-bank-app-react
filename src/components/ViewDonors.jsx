import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'

const ViewDonors = () => {
    const [data,ChangeData]=useState([])

    const fetchData=()=>{
        axios.get("https://host-demo-app.onrender.com/api/donors").then(
            (response)=>{
                
                ChangeData(response.data)
            }
        ).catch()
    }
    useEffect(()=>{
        fetchData()
    },[])
  return (
<div>
      <Navbar/>

      <div className="container">
        <h1 className="text-center mt-4">VIEW DONORS</h1>

        <div className="row mt-4">
          <div className="col-12">
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead className="table-danger">
                  <tr>
                    <th>Donor Name</th>
                    <th>Age</th>
                    <th>Gender</th>
                    <th>Blood Group</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>City</th>
                    <th>Weight (kg)</th>
                    <th>Last Donation Date</th>
                  </tr>
                </thead>

                <tbody>
                  {data.map((value, index) => (
                    <tr key={index}>
                      <td>{value.donor_name}</td>
                      <td>{value.age}</td>
                      <td>{value.gender}</td>
                      <td>{value.blood_group}</td>
                      <td>{value.phone}</td>
                      <td>{value.email}</td>
                      <td>{value.city}</td>
                      <td>{value.weight_kg}</td>
                      <td>{value.last_donation_date}</td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewDonors