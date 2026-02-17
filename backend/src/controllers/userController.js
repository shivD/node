import userServices from "../modals/userModal.js";
const handleResponse = (res, statusCode, status, message, data) => {
    res.status(statusCode).json({
        status,
        message,
        data
    });
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await userServices.getAllUsers(req.body);
    handleResponse(res, 200, 'success', "Users fetched successfully", users);
  } catch (error) {
    next(error);
  }
}

export const createUser = async (req, res) => {
  try {
    const userData = req.body;
    const newUser = await userServices.createUser(userData);
    handleResponse(res, 201, 'success', "User created successfully", newUser);
  }
  catch (error) {
    next(error);
  }
}

