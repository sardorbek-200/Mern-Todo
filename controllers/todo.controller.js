const Todo = require("../models/todo.model");

const getAllTodos = async (req, res, next) => {
  try {
    const todos = await Todo.find();
    res.status(200).json({
      success: true,
      message: "OK",
      data: todos,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getOneTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ success: false, message: "Todo not found" });
    }
    res.status(200).json({
      success: true,
      message: "OK",
      data: todo,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const createTodo = async (req, res, next) => {
  try {
    const { title } = req.body;
    const todo = await Todo.create({ title });

    res.status(201).json({
      success: true,
      message: "Created",
      data: todo,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const updateTodo = async (req, res, next) => {
  try {
    const { title } = req.body;
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title },
      { new: true, runValidators: true },
    );

    if (!todo) {
      return res.status(404).json({ success: false, message: "Todo not found" });
    }

    res.status(200).json({
      success: true,
      message: "Updated",
      data: todo,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(404).json({ success: false, message: "Todo not found" });
    }

    res.status(200).json({
      success: true,
      message: "Deleted",
      data: todo,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = {
  getAllTodos,
  getOneTodo,
  createTodo,
  updateTodo,
  deleteTodo,
};
