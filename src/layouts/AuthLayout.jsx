import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Welcome to App</h2>
      <Outlet />
    </div>
  );
}
