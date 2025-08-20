const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Task = require('../models/task.model'); 
const tasks = require('./tasks.json');

const insertTasks = async () => {
  try {
    await connectDB();
    await Task.deleteMany();  
    await Task.insertMany(tasks); 
    console.log(' Tasks inserted successfully');
    process.exit(); 
  } catch (error) {
    console.error(' Inserting failed:', error.message);
    process.exit(1);
  }
};

insertTasks();
