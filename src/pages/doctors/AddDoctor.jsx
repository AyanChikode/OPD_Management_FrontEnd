import React, { useState } from "react";
import { sendOtp, verifyOtp } from "../../services/emailService";
import { addDoctor } from "../../services/doctorService";

function AddDoctor() {
  const [doctor, setDoctor] = useState({
    name: "",
    email: "",
    password: "",
    specialization: "",
    qulification: "",
    clinic_name: "",
    address: "",
    mobileNo: "",
    status: "ACTIVE",
  });

  const [otp, setOtp] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);

  const handleChange = (e) => {
    setDoctor({
      ...doctor,
      [e.target.name]: e.target.value,
    });
  };

  const handleSendOtp = async () => {
    try {
      const res = await sendOtp(doctor.email);
      alert(res.data);
    } catch (error) {
      alert("Failed to send OTP");
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const res = await verifyOtp(
        doctor.email,
        parseInt(otp)
      );

      if (res.data.success) {
        setEmailVerified(true);
        alert("Email Verified Successfully");
      }
    } catch (error) {
      alert("Invalid OTP");
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!emailVerified) {
    alert("Please verify email first");
    return;
  }

  try {
    const response = await addDoctor(doctor);

    console.log(response.data);

    alert("Doctor Registered Successfully");

    setDoctor({
      name: "",
      email: "",
      password: "",
      specialization: "",
      qulification: "",
      clinic_name: "",
      address: "",
      mobileNo: "",
      status: "ACTIVE",
    });

    setOtp("");
    setEmailVerified(false);

  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
      "Registration Failed"
    );
  }
};

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">

          <div className="card shadow-lg border-0">
            <div className="card-header bg-primary text-white text-center">
              <h3 className="mb-0">Doctor Registration</h3>
            </div>

            <div className="card-body p-4">

              <form onSubmit={handleSubmit}>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Doctor Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={doctor.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Mobile Number
                    </label>
                    <input
                      type="text"
                      name="mobileNo"
                      className="form-control"
                      value={doctor.mobileNo}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-8 mb-3">
                    <label className="form-label">
                      Email
                    </label>

                    <div className="input-group">
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        value={doctor.email}
                        onChange={handleChange}
                        required
                      />

                      <button
                        type="button"
                        className="btn btn-warning"
                        onClick={handleSendOtp}
                      >
                        Send OTP
                      </button>
                    </div>
                  </div>

                  <div className="col-md-4 mb-3">
                    {emailVerified && (
                      <div className="alert alert-success py-2 mt-4 text-center">
                        ✓ Verified
                      </div>
                    )}
                  </div>

                  <div className="col-md-8 mb-3">
                    <label className="form-label">
                      OTP
                    </label>

                    <div className="input-group">
                      <input
                        type="number"
                        className="form-control"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                      />

                      <button
                        type="button"
                        className="btn btn-success"
                        onClick={handleVerifyOtp}
                      >
                        Verify OTP
                      </button>
                    </div>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Password
                    </label>

                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      value={doctor.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Specialization
                    </label>

                    <input
                      type="text"
                      name="specialization"
                      className="form-control"
                      value={doctor.specialization}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Qualification
                    </label>

                    <input
                      type="text"
                      name="qulification"
                      className="form-control"
                      value={doctor.qulification}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Clinic Name
                    </label>

                    <input
                      type="text"
                      name="clinic_name"
                      className="form-control"
                      value={doctor.clinic_name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12 mb-3">
                    <label className="form-label">
                      Address
                    </label>

                    <textarea
                      name="address"
                      rows="3"
                      className="form-control"
                      value={doctor.address}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                <div className="d-grid mt-3">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                  >
                    Register Doctor
                  </button>
                </div>

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AddDoctor;