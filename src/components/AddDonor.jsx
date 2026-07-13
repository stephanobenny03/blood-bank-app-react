import React, { useState } from 'react'
import NavBar from './NavBar'
import axios from 'axios';

const AddDonor = () => {
    const [input, ChangeInput] = useState(
        {
            donor_name: "",
            age: "",
            gender: "",
            blood_group: "",
            phone: "",
            email: "",
            city: "",
            weight_kg: "",
            last_donation_date: ""
        }
    );
    const inputHandler = (event) => {
        ChangeInput({ ...input, [event.target.name]: event.target.value });
    };

    const readValue = () => {
        console.log(input);

        axios
            .post("https://host-demo-app.onrender.com/api/add-donor", input)
            .then((response) => {
                console.log(response.data);

                alert("Donor added succesfully");
            })
            .catch((error) => {
                console.error("Error Adding Donor:", error);
                console.log(error.response);
                console.log(error.response.data);
                console.log(error.response.status);

                alert("Failed to Add Donor!!");
            });
    };
    return (

        <div>
            <NavBar />



            <h2 className="text-center p-5">ADD DONOR</h2>



            <div className="container">

                <div className="row">

                    <div className="col col-12">

                        <div className="row g-4">



                            <div className="col col-12 col-sm-6">

                                <label className="form-label">DONOR NAME</label>

                                <input type="text" className="form-control" 
                                name='donor_name'
                                value={input.donor_name}
                                onChange={inputHandler}
                                />

                            </div>



                            <div className="col col-12 col-sm-6">

                                <label className="form-label">AGE</label>

                                <input type="text" className="form-control" 
                                name='age'
                                value={input.age}
                                onChange={inputHandler}
                                />

                            </div>



                            <div className="col col-12 col-sm-6">

                                <label className="form-label">GENDER</label>

                                <input type="text" className="form-control" 
                                name='gender'
                                value={input.gender}
                                onChange={inputHandler}
                                />

                            </div>



                            <div className="col col-12 col-sm-6">

                                <label className="form-label">BLOOD GROUP</label>

                                <input type="email" className="form-control" 
                                name='blood_group'
                                value={input.blood_group}
                                onChange={inputHandler}
                                />

                            </div>



                            <div className="col col-12 col-sm-6">

                                <label className="form-label">PHONE</label>

                                <input type="tel" className="form-control" 
                                name='phone'
                                value={input.phone}
                                onChange={inputHandler}
                                />

                            </div>

                            <div className="col col-12 col-sm-6">

                                <label className="form-label">EMAIL</label>

                                <input type="tel" className="form-control" 
                                name='email'
                                value={input.email}
                                onChange={inputHandler}
                                />

                            </div>

                            <div className="col col-12 col-sm-6">

                                <label className="form-label">CITY</label>

                                <input type="tel" className="form-control" 
                                name='city'
                                value={input.city}
                                onChange={inputHandler}
                                />

                            </div>

                            <div className="col col-12 col-sm-6">

                                <label className="form-label">WEIGHT</label>

                                <input type="tel" className="form-control" 
                                name='weight_kg'
                                value={input.weight_kg}
                                onChange={inputHandler}
                                />

                            </div>

                            <div className="col col-12 col-sm-6">

                                <label className="form-label">LAST DONATION DATE</label>

                                <input type="date" className="form-control" 
                                name='last_donation_date'
                                value={input.last_donation_date}
                                onChange={inputHandler}
                                />

                            </div>


                            <div className="col col-12">

                                <button className="btn btn-dark" onClick={readValue}>

                                    Submit

                                </button>

                            </div>



                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default AddDonor