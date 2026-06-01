import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useFormik } from "formik";
import * as Yup from "yup";

import API from "../../services/api";

function Register() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const formik = useFormik({

    initialValues: {
      name: "",
      email: "",
      mobileNo: "",
      password: "",
      role: "ADMIN"
    },

    validationSchema: Yup.object({

      name: Yup.string()
        .required("Name is Required"),

      email: Yup.string()
        .email("Invalid Email")
        .required("Email is Required"),

      mobileNo: Yup.string()
        .required("Mobile Number is Required"),

      password: Yup.string()
        .min(6, "Minimum 6 Characters")
        .required("Password is Required")

    }),

    onSubmit: async (values) => {

      try {

        setLoading(true);

        let endpoint = "";

        let payload = {};

        // ADMIN

        if (values.role === "ADMIN") {

          endpoint = "/admin/register";

          payload = {
            name: values.name,
            email: values.email,
            mobileNo: values.mobileNo,
            password: values.password,
            token: "admin-token"
          };
        }

        // DOCTOR

        else if (values.role === "DOCTOR") {

          endpoint = "/doctors/register";

          payload = {
            name: values.name,
            email: values.email,
            password: values.password,
            mobileNo: values.mobileNo,
            specialization: "General",
            clinic_name: "OPD Clinic",
            address: "Latur",
            token: "doctor-token",
            status: "ACTIVE",
            qulification: "MBBS"
          };
        }

        // RECEPTION

        else {

          endpoint = "/receptions/register";

          payload = {
            name: values.name,
            email: values.email,
            mobile_no: values.mobileNo,
            password: values.password,
            shift: "Morning",
            doctorid: 1
          };
        }

      await API.post(endpoint, payload);

      // Email save karo
      localStorage.setItem("verifyEmail", values.email);

      // OTP Send API call
      await API.post("/email/send", {
        to: values.email
      });

      alert("OTP Sent Successfully");

      navigate("/email-verification");

      }

      catch (error) {

        console.log(error);

        alert("Registration Failed");
      }

      finally {

        setLoading(false);
      }

    }

  });

  return (

    <div className="container-fluid vh-100 bg-light d-flex justify-content-center align-items-center">

      <div className="card shadow border-0 rounded-4 p-4" style={{ width: "450px" }}>

        <div className="text-center mb-4">

          <h2 className="fw-bold text-primary">
            OPD Register
          </h2>

        </div>

        <form onSubmit={formik.handleSubmit}>

          {/* Role */}

          <div className="mb-3">

            <label className="form-label">
              Select Role
            </label>

            <select
              name="role"
              className="form-select"
              value={formik.values.role}
              onChange={formik.handleChange}
            >

              <option value="ADMIN">
                Admin
              </option>

              <option value="DOCTOR">
                Doctor
              </option>

              <option value="RECEPTION">
                Reception
              </option>

            </select>

          </div>

          {/* Name */}

          <div className="mb-3">

            <label className="form-label">
              Name
            </label>

            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter Name"
              value={formik.values.name}
              onChange={formik.handleChange}
            />

          </div>

          {/* Email */}

          <div className="mb-3">

            <label className="form-label">
              Email
            </label>

            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter Email"
              value={formik.values.email}
              onChange={formik.handleChange}
            />

          </div>

          {/* Mobile */}

          <div className="mb-3">

            <label className="form-label">
              Mobile Number
            </label>

            <input
              type="text"
              name="mobileNo"
              className="form-control"
              placeholder="Enter Mobile Number"
              value={formik.values.mobileNo}
              onChange={formik.handleChange}
            />

          </div>

          {/* Password */}

          <div className="mb-3">

            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter Password"
              value={formik.values.password}
              onChange={formik.handleChange}
            />

          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >

            {
              loading ? "Please Wait..." : "Register"
            }

          </button>

          <div className="text-center mt-3">

            <button
              type="button"
              className="btn btn-link"
              onClick={() => navigate("/")}
            >
              Already have account ? Login
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default Register;