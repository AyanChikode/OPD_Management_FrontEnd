import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";

import Dashboard from "../pages/dashboard/Dashboard";

import Patients from "../pages/patient/Patients";
import AddPatient from "../pages/patient/AddPatient";
import EditPatient from "../pages/patient/EditPatient";

import Doctors from "../pages/doctors/Doctors";
import AddDoctor from "../pages/doctors/AddDoctor";
import EditDoctor from "../pages/doctors/EditDoctor";
import Visits from "../pages/visits/Visits";
import AddVisit from "../pages/visits/AddVisit";
import EditVisit from "../pages/visits/EditVisit";
import AdminDashboard from "../pages/dashboard/AdminDashboard";
import DoctorDashboard from "../pages/dashboard/DoctorDashboard";
import ReceptionDashboard from "../pages/dashboard/ReceptionDashboard";
import ProtectedRoute from "../components/common/ProtectedRoute";
import AddPrescription from "../pages/prescriptions/AddPrescription";
import Prescriptions from "../pages/prescriptions/Prescriptions";
import EditPrescription from "../pages/prescriptions/EditPrescription";
import Medicines from "../pages/medicines/Medicines";
import AddMedicine from "../pages/medicines/AddMedicine";
import EditMedicine from "../pages/medicines/EditMedicine";
import Diagnostics from "../pages/diagnostics/Diagnostics";
import AddDiagnostic from "../pages/diagnostics/AddDiagnostic";
import EditDiagnostic from "../pages/diagnostics/EditDiagnostic";
import EmailVerification from "../components/layouts/EmailVerification";
import Register from "../pages/auth/Register";

function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>
        <Route
          path="/register"
          element={<Register />}
        />
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/patients"
          element={<Patients />}
        />

        <Route
          path="/add-patient"
          element={<AddPatient />}
        />

        <Route
          path="/edit-patient/:id"
          element={<EditPatient />}
        />

        <Route
          path="/doctors"
          element={<Doctors />}
        />

        <Route
          path="/add-doctor"
          element={<AddDoctor />}
        />

         <Route
          path="/add-prescription"
          element={<AddPrescription />}
        />

        <Route
          path="/prescription"
          element={<Prescriptions />}
        />

        <Route
          path="/edit-prescription/:id"
          element={<EditPrescription />}
        />

        <Route
          path="/edit-doctor/:id"
          element={<EditDoctor />}
        />
        <Route path="/visits" element={<Visits />} />

        <Route path="/add-visit" element={<AddVisit />} />

        <Route
          path="/edit-visit/:id"
          element={<EditVisit />}
        />

        <Route
          path="/"
          element={<Login />}
        />

        {/* ADMIN */}

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* DOCTOR */}

        <Route
          path="/doctor-dashboard"
          element={
            <ProtectedRoute allowedRole="DOCTOR">
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />

        {/* RECEPTION */}

        <Route
          path="/reception-dashboard"
          element={
            <ProtectedRoute allowedRole="RECEPTION">
              <ReceptionDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/medicines"
          element={<Medicines />}
        />

        <Route
          path="/add-medicine"
          element={<AddMedicine />}
        />

        <Route
          path="/edit-medicine/:id"
          element={<EditMedicine />}
        />

        <Route
          path="/diagnostics"
          element={<Diagnostics />}
        />

        <Route
          path="/add-diagnostic"
          element={<AddDiagnostic />}
        />
        <Route
          path="/email-verification"
          element={<EmailVerification />}
        />

        <Route
          path="/edit-diagnostic/:id"
          element={<EditDiagnostic />}
        />
      </Routes>


    </BrowserRouter>
  );
}

export default AppRoutes;