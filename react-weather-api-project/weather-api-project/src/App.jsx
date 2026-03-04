
//import './App.css'
// import Button from '@mui/material/Button'; // here this button we have imported from ui is a component in itself
// import DeleteIcon from '@mui/icons-material/Delete';
// import Fingerprint from '@mui/icons-material/Fingerprint';
// import Alert from '@mui/material/Alert';


import InfoBox from "./InfoBox.JSX";
import SearchBox from "./SearchBox";
import WeatherApp from "./WeatherApp";


function App() {
  //  let agu = () => {
  //     alert("why is wifi not working today ");
  //   }
  // let handleClick = () =>{
  //   console.log("button was clicked dude ");
  // }
  //   let styleOne = {
  //    color: "black",
   

  //   }
   
  

  return (
  
    <>
      {/* <h1 style={styleOne}>Material UI Demo</h1>
      <Button variant="contained" onClick={handleClick}>Click me</Button> <br></br>

 <Button variant="outlined" disabled> Disabled </Button> <br></br>


   <Button color="secondary">Secondary</Button> <br></br>
      <Button  size="small" variant="contained" color="success">
        Success
      </Button> <br></br>
     

     <Button variant="outlined" startIcon={<DeleteIcon />} size="small">Delete me </Button> <br></br>

      <Button aria-label="fingerprint" color="success" onClick={agu} >
        <Fingerprint />
      </Button>


      <Alert severity="warning" onClose={() => {}}>Alert</Alert>


       <Alert
        severity="success"
        action={
          <Button color="inherit" size="small">
            UNDO
          </Button>
        }
      >
        This Alert uses a Button component for its action.
      </Alert> */}





      {/* <SearchBox/>
      <InfoBox/> */}
<WeatherApp/>
    </>
  )
}

export default App
