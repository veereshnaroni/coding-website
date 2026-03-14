import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{textAlign:"center"}}>
      <h1>Veeresh Coding Learning Platform</h1>
      <p>Practice coding like LeetCode</p>

      <br/>

      <Link to="/problems">
        <button>View Coding Problems</button>
      </Link>

      <br/><br/>

      <Link to="/editor">
        <button>Open Code Editor</button>
      </Link>

      <br/><br/>

      <Link to="/login">
        <button>Login</button>
      </Link>

      <br/><br/>

      <Link to="/dashboard">
        <button>Dashboard</button>
      </Link>
    </div>
  );
}