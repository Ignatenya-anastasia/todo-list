import {Request, Response, NextFunction} from "express";

function checkBody(req: Request, res: Response, next: NextFunction){
    const {title, description, completed, createdAt} = req.body;
    if (!title || typeof title !== 'string') throw new Error('Заголовок (title) обязателен и должен быть строкой');
    if (typeof description !== 'string') throw new Error('Описание (description) должно быть строкой');
    if (completed !== undefined && typeof completed !== 'boolean') throw new Error('Статус (completed) должен быть true или false');
    next();
};

function checkID(req: Request, res: Response, next: NextFunction){
    const {id} = req.params;
    if(isNaN(id)) throw new Error('Некорректный ID задачи');
    next()
};

export {checkBody, checkID};