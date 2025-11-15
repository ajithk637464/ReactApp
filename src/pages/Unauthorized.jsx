import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <>
    <h3 style={{ color: "red" }}>
      ❌ Unauthorized - You don’t have access to this page
    </h3>
    <Link to="/dashboard">Go back</Link>
    </>
    
  );
}
