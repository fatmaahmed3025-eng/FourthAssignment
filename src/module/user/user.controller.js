import { Router } from 'express';
import { getUserData, getUserByID, addUser, updateUser, deleteUser } from './user.service.js';
const router = Router();

router.get('/users', (req, res) => {
    const userData = getUserData();
    res.json(userData);
});

router.post('/add-user', (req, res) => {
    let { name, age } = req.body;
    let users = addUser(name, age);
    res.json(users)
});

router.get('/get-user-by-id/:id', (req, res) => {
    let { id } = req.params;
    let userData = getUserByID(id);
    res.json(userData);
});

router.put('/update-user-by-id', (req, res) => {
    let { id } = req.query;
    let { name, age } = req.body;
    let users = updateUser(id, name, age);
    res.json(users);
});

router.delete('/delete-user-by-id/:id', (req, res) => {
    let { id } = req.params;
    let users = deleteUser(id);
    res.json(users)
});

export default router;
