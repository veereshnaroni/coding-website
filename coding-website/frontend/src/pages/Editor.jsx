import Editor from "@monaco-editor/react";
import { useState } from "react";
import axios from "axios";

export default function CodeEditor() {

  const [code,setCode] = useState("// write code here");

  const runCode = () => {
    alert("Code execution coming soon");
  };

  const submit = async () => {

    await axios.post("http://localhost:5000/api/submit",{
      user:"veeresh",
      problem:"two-sum",
      code,
      result:"submitted"
    });

    alert("Code Submitted!");
  };

  return (

    <div style={{padding:"20px"}}>

      <h2>Code Editor</h2>

      <Editor
        height="400px"
        language="javascript"
        value={code}
        onChange={(value)=>setCode(value)}
      />

      <br/>

      <button onClick={runCode}>Run Code</button>

      <button onClick={submit} style={{marginLeft:"10px"}}>
        Submit
      </button>

    </div>
  );
}