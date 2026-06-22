import express from "express";
import {Request, Response, NextFunction} from "express";
import {postData, getData, putData, deleteData} from '../services/service';
import {checkBody, checkID} from '../middlewares/middleware';

const route = express.Router();

route.post('/', checkBody, async (req: Request, res: Response) => {
    try{
        const {title, description, completed, createdAt} = req.body;
        const result = await postData(title, description, completed, createdAt);
        res.status(200).send(result)
    }catch(err: any){
        res.status(400).send(err.message)
    }
    
});

route.get('/', async (req: Request, res: Response) => {
    try{
        const result = await getData();
        res.status(200).send(result)
    }catch(err: any){
        res.status(400).send(err.message)
    }
});

route.put("/:id", checkBody, checkID,  async (req: Request, res: Response) => {
    try{
        const {id} = req.params;
        const {title, description, completed, createdAt} = req.body;
        const result = await putData(id, title, description, completed, createdAt);
        res.status(200).send(result)
    }catch(err: any){
        res.status(400).send(err.message)
    }
});

route.delete("/:id", checkID, async (req: Request, res: Response) => {
    try{
        const {id} = req.params;
        const result = await deleteData(id);
        res.status(200).send(result)
    }catch(err: any){
        res.status(400).send(err.message);
    }
});



export default route;