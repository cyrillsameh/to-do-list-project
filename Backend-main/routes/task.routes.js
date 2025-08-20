const express = require('express');
const router = express.Router();
const taskControllers = require('../controllers/task.controllers');

router.route('/')
  .get(taskControllers.getAllTasks)    
  .post(taskControllers.createTask);   

router.route('/:id')
  .get(taskControllers.getTaskById)     
  .patch(taskControllers.updateTaskById) 
  .delete(taskControllers.deleteTaskById); 
module.exports = router;
