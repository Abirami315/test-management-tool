import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/login/login";
import Signup from "./components/signup/signup";
import Dashboard from "./components/dashboard/dashboard";
//import TestCases from "./components/TestCases/testcases";
import UseCasePage from "./components/dashboard/GenerateUseCase";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />}/>
       {/* <Route path="/projects/:projectId/testcases" element={<TestCases />}/> */}
        <Route path="/usecase/:projectId" element={<UseCasePage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
