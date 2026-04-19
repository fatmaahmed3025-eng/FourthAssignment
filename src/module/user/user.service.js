let users = [
    { id: 1, name: 'Fatma', age: 22 },
    { id: 2, name: 'Ahmed', age: 25 },
];
export const getUserData = () => {
    return users;
}
export const getUserByID = (id) => {
    let userData = users.find(user => user.id == id);
    return userData
}
export const addUser = (name, age) => {
    users.push({ id: users.length + 1, name: name, age: age });
    return users
}
export const updateUser = (id, name, age) => {
    let foundUser = users.find(user => user.id == id);
    foundUser.name = name;
    foundUser.age = age;
    return users;
}
export const deleteUser = (id) => {
    let user = users.findIndex(user => user.id == id);
    users.splice(user, 1);
    return users;
}

