const express = require('express');
const app = express();

const data = [
    { id: 1, name: 'ahmed', age: 20 },
    { id: 2, name: 'majdi', age: 23 }
];

app.post('/adduser', (req, res) => {
    const { name, age } = req.body;
    data.push({ id: data.length + 1, name, age });
    res.send({ message: "user added successfully", count: data.length });
});
/*app.get('/user/:id',(req,res)=>{
    const id =parseInt(req,params.id);
    const user = data.find(element=>{
        element.id===id
    })
    if (!user){
        return res.status(404).send('user not found')
    }
    return user;
})*/
app.get('/user/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = data.find(element => element.id === id);

    if (!user) {
        return res.status(404).send('user not found');
    }

    return res.status(200).send(user);
})
app.get('/', (req, res) => {
    res.send('<h1> hello to my express app </h1>');
});

const PORT = 4700;

app.listen(PORT, () => {
    console.log('server running ...');
});