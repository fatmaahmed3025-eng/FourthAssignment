const arr = [{ id: 1, name: 'fatma', age: 27 },
{ id: 2, name: 'fatma', age: 27 }];
const id = 1;
const updatedArr = { age: 25 };

let foundUser = arr.findIndex(user => user.id === id);
for (let key in updatedArr) {
    arr[foundUser][key] = updatedArr[key];
}
console.log(arr);
