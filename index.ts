import express from "express";
import {Request, Response, NextFunction} from "express";
import bodyParser from "body-parser";
import cors from "cors";

import controller from "./src/controllers/controller";


const app = express();

app.use(cors());
app.use("/", bodyParser.json());

app.use("/tasks", controller);

app.use("/", (err: any, req: Request, res: Response, next: NextFunction) => {
    res.status(404).send(err.message);
});

app.listen(3003, () => {
    console.log("run");
    
});
