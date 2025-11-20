const UsersModel = require('../models/users');

const getAllUsers = async (req, res) => {
    try{
        const [data] = await UsersModel.getAllUsers();
        res.json({
        message: 'GET all user succes',
        data: data
        });
    } catch (error){
        res.status(500).json({
            message: 'Servere Error',
            ServerMessage: error,
        })
    }

    
}

const createUser = (req, res) => {
    console.log(req.body);
    res.json({
        message: 'CREATE new user succes',
        data: req.body
    });
}

const updateUser = (req, res) => {
    const {idUser} = req.params;
    console.log('idUser:', idUser);
    res.json({
        message: 'UPDATE user succes',
        data: req.body,
    })
}

const deleteUser = (req, res) =>{
    const {idUser} = req.params;
    console.log('idUser:', idUser);
    res.json({
        message: 'DELETE user success',
        data: {
            id: idUser,
            name: "Indra",
            email: "indra@gmail.com",
            address: "Cianjur"
        }
    })
}

module.exports = {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser,
}