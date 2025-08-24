import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Todo from './Todo';
import './App.css'
import { useState,useEffect,useMemo,useReducer } from 'react';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import { v4 as uuidv4 } from 'uuid';
import Snackbar from './snackbar';
import  ToastContext  from './ToastContext';
uuidv4();
const inittodos=[{
  id:uuidv4(),
  title:"programing",
  details:"stude React course",
  isComplete:false
},{
  id:uuidv4(),
  title:"english",
  details:"stude english course",
  isComplete:false
},{
  id:uuidv4(),
  title:"training",
  details:"do some exercise",
  isComplete:false
}]
//////////////////////////////////////////////
//reducer 
const todosforreducer=JSON.parse(localStorage.getItem("todos"))??[]
function reducer(currentState,action){
  var updatedTodo=[]
    if(action.type==="changestatus"){
      updatedTodo=action.payload.todos.map((t)=>
        t.id === action.payload.id
          ? { ...t, isComplete: !t.isComplete }
          : t )
        currentState=updatedTodo
    }else if(action.type==="updateDetails"){
      updatedTodo=action.payload.todos.map((t)=>
      t.id === action.payload.id
          ? { ...t, details: action.payload.description }
          : t )        
        currentState=updatedTodo
    } 
    return updatedTodo
  }
///////////////////////
export default function SimpleContainer() {
  const [displaybtngroup,setbtnclass]=useState("all")
  const[titleTask,settitle]=useState("")  
  const[todos,settodos]=useState(inittodos)
  const[snackbarText,setsnackbartext]=useState("")
  const [open, setOpen] = React.useState(false);
  const [reducertodo,dispatch]=useReducer(reducer,todosforreducer)
  
  function changeComplete(id){
        dispatch({
        type:"changestatus",
        payload:{
          id:id,
          todos:todos
        }
      })
      
    }
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(reducertodo));
  settodos(reducertodo); // Only if you still use useState
}, [reducertodo]);
      
  function handeldelet(id){
    const updatedtodos=todos.filter(product => product.id !== id)
      settodos(updatedtodos)
      localStorage.setItem("todos",JSON.stringify(updatedtodos))
  }
  // usememo is hook to handle cashe value and memoizing variables to optimize rect component
  // return handel undefined value
const completedarr=useMemo(()=>{
 return todos.filter((t)=>{
  return t.isComplete;
}) 
},[todos])

const not_completedarr=useMemo(()=>{
   return todos.filter((t)=>{
  return !t.isComplete;
})},[todos])

// change todos 
  let usedTodos=todos
  if(displaybtngroup==="finished"){
      usedTodos=completedarr
  }
  if(displaybtngroup==="not-finished"){  
    usedTodos=not_completedarr  
  }
  function updatetilte(id,newtitle){
    const updatedtodos=todos.map((t)=>{
        if (t.id===id){
          t.title=newtitle
        }return(t);} )      
      settodos(updatedtodos)
      localStorage.setItem("todos",JSON.stringify(updatedtodos))
  }



  function updatedescription(id,description){
      dispatch({
        type:"updateDetails",
        payload:{
          id:id,
          description:description,
          todos:todos
        }
      })
    }

  function handeladd(){
  const newtodos={
    id:uuidv4(),
    title:titleTask,
    details:"",
    isComplete:false
  }
  handelopen("task succefully added")
  const updatedTodos=[...todos,newtodos]
  settodos(updatedTodos)
  settitle("")
  localStorage.setItem("todos",JSON.stringify(updatedTodos))
}

 

  const arrOFTask=usedTodos.map((task)=>{
      return(<Todo key={task.id} t={task} updatedes={updatedescription} update={updatetilte} deletefunc={handeldelet} change={changeComplete} 
        iscomplete={task.isComplete} nameOFtask={task.title} taskdescription={task.details}></Todo>);
  })
  const btnStyle = {
  padding: '8px 16px',
  minWidth: '100px',
  fontSize: '14px',
  textTransform: 'capitalize'
};


function changedisplay(e){
    setbtnclass(e.target.value)   
}
useEffect(()=>{
  const newtodoss=JSON.parse(localStorage.getItem("todos"))??[]
  settodos(newtodoss)
},[])

function handelopen(message){
  setsnackbartext("add is complete")
  setOpen(true);
  setsnackbartext(message)
  setTimeout(()=>{
    setOpen(false)
  },2000)
}

  return (
<div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
  <ToastContext.Provider value={{handelopen}}>
      <CssBaseline />
      <Container maxWidth="sm">
        <Card sx={{
          maxHeight:"80vh",
          overflow:"scroll",
          minWidth: 275,
          textAlign: "center",
          border: "1px solid black",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
          transition: "box-shadow 0.3s ease, transform 0.3s ease",
          borderRadius: "8px",
          '&:hover': {
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
            transform: 'translateY(-4px)',
          }
        }}>
      <CardContent>
        <Typography gutterBottom sx={{ color: 'orange', fontSize: 30,fontFamily:"Oswald", fontWeight:"900" }}>
          my list 
        </Typography>
        <Divider />
        <ToggleButtonGroup
      exclusive
      value={displaybtngroup}
      onChange={changedisplay}
      aria-label="text alignment"
      style={{ marginTop: '20px', display: 'flex', justifyContent: 'center'}}
    >
      <ToggleButton value="all" style={btnStyle}>
        All
      </ToggleButton>
      <ToggleButton value="finished" style={btnStyle}>
        Finished
      </ToggleButton>
      <ToggleButton value="not-finished" style={btnStyle}>
        Not Finished
      </ToggleButton>
    </ToggleButtonGroup>
      </CardContent>
      {arrOFTask}
      <div style={{textAlign:"center",marginBottom:"20px",marginTop:"20px"}}>
      <Grid container spacing={2} style={{marginLeft:"35px",textAlign:"center"}}>
        <Grid size={7} >
           <TextField  
           value={titleTask} onChange={(e)=>settitle(e.target.value)}
           style={{width:"100%",borderRadius:"50pxpx"}} id="outlined-basic" label="Task name" variant="outlined" />
        </Grid>
        <Grid size={5}>
          <Button 
          disabled={titleTask.length===0}
          onClick={handeladd} style={{height:"100%",borderRadius:"25px",backgroundColor:"#ffa726"}} variant="contained">Add task</Button>
          </Grid>
        </Grid>
        </div>
        
    </Card> 
            <Snackbar openvalue={open} snackbarText={snackbarText}>  </Snackbar>

      </Container>
      </ToastContext.Provider>
    </div>
  );
}