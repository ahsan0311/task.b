import express from 'express';
import { Taskmodel } from '../models/taskmodel.js';

const TaskRouter = express.Router();

TaskRouter.get("/" , async (req , res)=>{

    try{
           
        const getalltask = await Taskmodel.find();

        res.send({status : 200 , message : "All Tasks" , data : getalltask})


    }catch(err){
        res.status(500).json({message : err.message})
    }
 
})



TaskRouter.post("/add" , async (req , res)=>{

    try{

        const data = req.body

        console.log(data)

        await Taskmodel.create(data);

        res.send({status : 200 , message : "Task Added Successfully" , data : data})





    }catch(err){
        res.status(500).json({message : err.message})
    }
})


TaskRouter.delete("/delete/:id" , async (req ,res)=>{

    try{

        const {id} = req.params;

       const response = await Taskmodel.findByIdAndDelete(id);

        res.send({status : 200 , message : "Task Deleted Successfully"  , data : response})
        
    }catch(err){
        res.status(500).json({message : err.message})
    }

    })


    
TaskRouter.delete("/update/:id" , async (req ,res)=>{

    try{

        const {id} = req.params;

        const data = req.body;

       const response = await Taskmodel.findByIdAndUpdate(id,data);

        res.send({status : 200 , message : "Task Deleted Successfully"  , data : response})
        
    }catch(err){
        res.status(500).json({message : err.message})
    }

    })



export default TaskRouter;
