import logo from './logo.svg';
import './App.css';
import * as React from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useState } from 'react';
import { useRef, useEffect } from 'react';
import LoginPage from './LoginPage';
import { Routes, Route } from 'react-router-dom';
import Page2 from './Page2';
import { Link } from 'react-router-dom';
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>

  );
}

function Routing() {
  return (<Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/page2" element={<Page2 />} />
  </Routes>);
}

function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          My App
        </Typography>
        <Button color="inherit" component={Link} to="/login">
          Login
        </Button>
        <Button color="inherit" component={Link} to="/page2">
          Page2
        </Button>
      </Toolbar>
    </AppBar>
    /*<nav>
      <Link to="/login">Login</Link>
      <Link to="/page2">Page2</Link>
    </nav>*/
  );
}

function RenderImage() {
  return (<img alt='' src='https://upload.wikimedia.org/wikipedia/commons/2/2f/ABC-2021-LOGO.svg' width="200" height="200" />)
}

const person = {
  name: 'Gregorio Y. Zara',
  theme: {
    backgroundColor: 'black',
    color: 'pink'
  }
};

function MethodWithArgs(props) {
  return (<div>
    <h1>My name is {props.name} and id is {props.id} [Use of props].</h1>
    <h3>Data from person object which is nested</h3>
    <h3>Name: {person.name}.   backgroundColor: {person.theme.backgroundColor}</h3>
    <div>
      {props.name === "Abc" && <h4>With Abc name</h4>}
      {props.name !== "Abc" && <h4>Without Abc name</h4>}
    </div>
  </div>);
}

// Listing
function Listing({ list }) {
  console.log(list);

  let nameList = list.filter(x => x.includes('Name'));
  let personList = list.filter(x => x.includes('Person'));

  return (<div>Name List: <ListRender list={nameList}></ListRender>
    Person List: <ListRender list={personList}></ListRender></div>);
}

function ListRender({ list }) {
  let listShow = list.map(element => <li>
    {element}
  </li>);

  return (<ul> {listShow} </ul>);
}

function BasicButtons() {
  let [count, setCount] = useState(0);
  const inputField = useRef(null);

  function HandleCounter() {
    setCount(count + 1);
    console.log(count);
  }

  function focusText() {
    console.log("Current value " + inputField.current.value);
    inputField.current.focus();
  }

  return (<div>
    <h2>Counter: {count}</h2>
    <Stack spacing={2} direction="row">
      <Button variant="text" onClick={clicked}>Text</Button>
      <Button variant="contained" onClick={focusText}>
        Focus Input </Button>
      <Button variant="outlined" onClick={HandleCounter}> Counter </Button>
      <input type='text' ref={inputField} />
    </Stack>
  </div>
  );
}

function IpAddress() {
  //let ips = "103.13.104.98";

  let [inputip, setInputip] = useState("103.13.104.98");
  let url = "http://ip-api.com/json/" + inputip;

  const ipField = useRef(null);

  let [ipData, setIpData] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(response => response.json())
      .then(data => { setIpData(data); console.log(data) })
      .catch(error => console.error('Error fetching users:', error));
  }, [inputip]);

  function fetchip() {
    console.log("Ip " + ipField.current.value);
    setInputip(ipField.current.value);
  }

  return (<div>
    <h3>Weather data fetched from api</h3>
    <input type='text' ref={ipField} />
    <Button variant="contained" onClick={fetchip}> Fetch Ip Details </Button>
    {ipData === null ? <p>Fetching ip...</p> : (
      <div>
        <h4>IP Details</h4>
        <ul style={{ textAlign: 'left', display: 'inline-block' }}>
          {Object.entries(ipData).map(([key, value]) => (
            <li key={key}><strong>{key}:</strong> {String(value)}</li>
          ))}
        </ul>
      </div>
    )}
  </div>);
}

function clicked() {
  return (alert('Button Text clicked'));
}
// write function to add two numbers

export default App;
export { RenderImage };
export { MethodWithArgs };
export { Listing };
export { BasicButtons };
export { IpAddress };
export { Routing };
export { Navbar };
