import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

function EmailVerification() {

  const navigate = useNavigate();

  const [otp, setOtp] = useState("");

  const email = localStorage.getItem("verifyEmail");

  const handleVerifyOtp = async () => {

    try {

      const res = await API.post(
        "/email/verify-email-otp",
        {
          email,
          otp: Number(otp)
        }
      );

      if (res.data.success) {

        alert("Email Verified Successfully");

        localStorage.removeItem(
          "verifyEmail"
        );

        navigate("/");
      }

    }

    catch (error) {

      alert(
        error.response?.data?.message ||
        "Invalid OTP"
      );
    }
  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-4">

          <div className="card shadow p-4">

            <h3 className="text-center">
              Verify Email
            </h3>

            <p className="text-center">
              OTP sent to
              <br />
              <strong>{email}</strong>
            </p>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value)
              }
            />

            <button
              className="btn btn-success w-100"
              onClick={handleVerifyOtp}
            >
              Verify OTP
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EmailVerification;