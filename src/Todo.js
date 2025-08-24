import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

import ToastContext from './ToastContext';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import Button from '@mui/material/Button';
import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import { useState } from 'react';
import TextField from '@mui/material/TextField';
import { useContext } from 'react';
export default function Todo({change,t,deletefunc,update,updatedes}){
    const {handelopen}=useContext(ToastContext)
    const [open,setOpen]=useState(false)
    const [updatetitle,settitle]=useState("")
    const [updatedescription,setdescription]=useState("")
    function changeiscomplete(){
        change(t.id);
        handelopen("status changed")
    }
    function handeldelete(){
        deletefunc(t.id) 
        handelopen("task deleted")

    }
    function handleClose(){
        setOpen(!open)
    }
    function handelupdate(){
        console.log("update")
        update(t.id,updatetitle)
         setOpen(!open)
         settitle("")
         handelopen("task name change")
    }
    function handelupdatedescription(){
        updatedes(t.id,updatedescription)
         setOpen(!open)
         setdescription("")
         handelopen("task details changed")
    }
    
    return(
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",marginBottom:"10px"}}> 
        <Card className='cardtodo' sx={{ width: '90%' ,maxHeight:"100",marginTop:"0px",background:'#ffa726', borderRadius:"25px" }}>
      <CardContent>
        <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={7}>
           <Typography style={{textAlign:"left",fontSize:"25px", marginLeft:"10px" ,textDecoration:t.isComplete?"line-through":"none"}}>
            {t.title}
        </Typography>
        <Typography style={{textAlign:"left",fontSize:"15px", marginLeft:"10px",fontFamily:"Oswald", fontWeight:"900"}}>
            {t.details}
        </Typography>
        </Grid>
        <Grid size={5}>
        <div
  style={{
    display: "flex",
    justifyContent: "center", // 👈 center buttons
    alignItems: "center",
    gap: "4px",
  }}
>
        <IconButton onClick={()=>changeiscomplete()} className='iconbtn'
         style={{color:t.isComplete?"white": "green" , border:" solid green 3px", background:t.isComplete?"green": "white"}}>
            <CheckIcon></CheckIcon>
            </IconButton>
            <IconButton
            className='iconbtn' onClick={handleClose} style={{color:"#7cb342" , border:" solid #7cb342 3px",background:"white"}} >
            <EditIcon/>
            </IconButton>
            <IconButton  onClick={handeldelete} className='iconbtn' aria-label="delete" style={{color:"red" , border:" solid red 3px" ,background:"white"}}>
            <DeleteIcon />
            </IconButton>
            <div style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
            <Dialog onClose={handleClose} open={open}>
            <DialogTitle>update task title</DialogTitle>
            <div style={{display:"flex"}}>
            <TextField  
                 value={updatetitle} onChange={(e)=>settitle(e.target.value)}
                 style={{marginLeft:"5px",marginBottom:"5px",width:"50%",borderRadius:"50pxpx"}} id="outlined-basic" label="Task name" variant="outlined" />
            <Button onClick={()=>handelupdate()} style={{width:"50%",marginTop:"5px",marginLeft:"5px",height:"100%",borderRadius:"25px",backgroundColor:"#ffa726"}} variant="contained">update </Button>
            </div>
            <div style={{display:"flex"}}>
            <TextField  
                 value={updatedescription} onChange={(e)=>setdescription(e.target.value)}
                 style={{marginLeft:"5px",marginBottom:"5px",width:"50%",borderRadius:"50pxpx"}} id="outlined-basic" label="Task description" variant="outlined" />
            <Button onClick={()=>handelupdatedescription()} style={{width:"50%",whiteSpace: 'nowrap',marginTop:"5px",marginLeft:"5px",height:"100%",borderRadius:"25px",backgroundColor:"#ffa726"}} variant="contained">update description </Button>
            </div>
    </Dialog>
    </div>
        </div>

        </Grid>
 
      </Grid>
    </Box>
       
        
      </CardContent>
    </Card>
        </div>
    )
}


