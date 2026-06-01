import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import {
  adminLogin,
  doctorLogin,
  receptionLogin,
} from "../../services/authService";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      let res;

      // 🔥 ROLE BASED LOGIN API

      if (formData.role === "ADMIN") {

        res = await adminLogin({
          email: formData.email,
          password: formData.password,
        });

      }

      else if (formData.role === "DOCTOR") {

        res = await doctorLogin({
          email: formData.email,
          password: formData.password,
        });

      }

      else if (formData.role === "RECEPTION") {

        res = await receptionLogin({
          email: formData.email,
          password: formData.password,
        });

      }

      // 🔐 SAVE TOKEN + ROLE

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "role",
        formData.role
      );

      toast.success("Login Success");

      // 🔥 ROLE BASED DASHBOARD

      if (formData.role === "ADMIN") {

        navigate("/admin-dashboard");

      }

      else if (formData.role === "DOCTOR") {

        navigate("/doctor-dashboard");

      }

      else if (formData.role === "RECEPTION") {

        navigate("/reception-dashboard");

      }

    }

    catch (error) {

      console.log(error);

      toast.error("Invalid Credentials");
    }
  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-4">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              Login
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">

                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="mb-3">

                <label>Password</label>

                <input
                  type="password"
                  name="password"
                  className="form-control"
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="mb-3">

                <label>Role</label>

                <select
                  name="role"
                  className="form-select"
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select Role
                  </option>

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

              <button
                type="submit"
                className="btn btn-primary w-100"
              >
                Login
              </button>
              <div className="text-center mt-3">
                <Link
                  to="/register"
                  className="text-decoration-none"
                >
                  Don't have an account? Register
                </Link>
              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;