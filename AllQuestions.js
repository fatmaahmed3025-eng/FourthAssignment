import express from 'express';
import fs from 'fs';

const app = express();

app.listen(3000, () => {
    console.log("Server is runnig on port 3000");
})

app.use(express.json());

let users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));

// Question 1
app.post('/add-user', (req, res) => {
    let { name, age, email } = req.body;
    if (users.find(user => user.email === email)) {
        res.json({ "message": "email exists" })
    }
    else {
        users.push({ id: users.length + 1, name: name, age: age, email: email });
        fs.writeFileSync('users.json', JSON.stringify(users))
        res.json({ message: "user added", users })
    }
});

// Question 2 

app.put('/update-user-by-id/:id', (req, res) => {
    let { id } = req.params;
    let data = req.body;
    let foundUser = users.findIndex(user => user.id == id);
    let updatedKey = [];
    if (foundUser != -1) {
        for (let key in data) {
            users[foundUser][key] = data[key];
            updatedKey.push(key);
        }
        fs.writeFileSync('users.json', JSON.stringify(users));
        res.json({ message: `User ${updatedKey.join(', ')} updated successfully` })
    }
    else {
        res.json({ "message": "User not found" });
    }
});

// Question 3

app.delete('/delete-user-by-id/:id', (req, res) => {
    let { id } = req.params;
    let user = users.findIndex(user => user.id == id);
    if (user != -1) {
        users.splice(user, 1);
        fs.writeFileSync('users.json', JSON.stringify(users));
        res.json({ "message": "User deleted successfully" });
    }
    else {
        res.json({ "message": "User can not be found" });
    }
});

// Question 4 

app.get('/get-user-by-name', (req, res) => {
    let { name } = req.query;
    let userData = users.find(user => user.name == name);
    if (userData){
        res.json(userData);
    }
    else{
        res.json({ "message": "User name not found" });
    }    
});

// Question 5

app.get('/get-all-users', (req, res) => {
    res.json(users);
});

// Question 6

app.get('/filter', (req, res) => {
    let { age } = req.query;
    let usersData = users.find(user => user.age > age);
    if (usersData){
        res.json(usersData);
    }
    else{
        res.json({ "message": "No user found" });
    }
});

// Question 7

app.get('/get-user-by-id/:id', (req, res) => {
    let { id } = req.params;
    let userData = users.find(user => user.id == id);
    res.json(userData);
});



app.delete('/delete-user-by-id/:id', (req, res) => {
    let { id } = req.params;
    let user = users.findIndex(user => user.id == id);
    users.splice(user, 1);
    res.json(users)
});


