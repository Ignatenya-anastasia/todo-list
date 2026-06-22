import {pool} from "../db";
import { iTask } from "../interface/interface";

async function postTasks(title: string, description: string, completed: boolean, createdAt: string): Promise<iTask[]> {
    const connection = await pool.connect();
    try{
        await connection.query("begin");
        const sql = "insert into users (title, description, completed, createdAt) values ($1, $2, $3, $4)";
        await connection.query(sql, [title, description, completed, createdAt]);
        const sql2 = "select * from users";
        const result = await connection.query(sql2);
        await connection.query("commit");
        return result.rows;
    }catch(err: any){
        await connection.query("rollback");
        throw new Error();
    }
};

async function getTask(): Promise<iTask[]> {
    const connection = await pool.connect();
    try{
        await connection.query("begin");
        const sql = "select * from users";
        const result = await connection.query(sql);
        await connection.query("commit");
        return result.rows;
    }catch(err: any){
        await connection.query("rollback");
        throw new Error();
    };
};

async function putTask(id: number, title: string, description: string, completed: boolean, createdAt: string): Promise<iTask[]> {
    const connection = await pool.connect();
    try{
        await connection.query("begin");
        const sql = "update users set title = $1, description = $2, completed = $3, createdAt = $4  where id = $5";
        await connection.query(sql, [title, description, completed, createdAt, id]);
         const sql2 = "select * from users";
        const result = await connection.query(sql2);
        await connection.query("commit");
        return result.rows;
    }catch(err: any){
        await connection.query("rollback");
        throw new Error();
    };
};

async function deleteTask(id:number): Promise<iTask[]>{
    const connection = await pool.connect();
    try{
        await connection.query("begin");
        const sql = "delete from users where id =$1";
        await connection.query(sql, [id]);
        const sql2 = "select * from users";
        const result = await connection.query(sql2);
        await connection.query("commit");
        return result.rows;
    }catch(err: any){
        await connection.query("rollback");
        throw new Error();
    };
};

export {postTasks, getTask, putTask, deleteTask}