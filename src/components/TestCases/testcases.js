import { useEffect, useState } from "react";
import axios from "axios";

function TestCases({ projectId }) {
  const [testCases, setTestCases] = useState([]); 

  useEffect(() => {
    if (!projectId) return;

    axios
      .get(`http://localhost:5000/testcases/${projectId}`)
      .then((res) => {
        
        setTestCases(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error(err);
        setTestCases([]); 
      });
  }, [projectId]);

  return (
    <div>
      <h2>Test Cases</h2>

      {testCases.length === 0 ? (
        <p>No test cases found</p>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>Requirement ID</th>
              <th>Test Case ID</th>
              <th>Title</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {testCases.map((tc) => (
              <tr key={tc._id}>
                <td>{tc.requirementId}</td>
                <td>{tc.testCaseId}</td>
                <td>{tc.title}</td>
                <td>{tc.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TestCases;
