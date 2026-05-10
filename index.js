const express = require('express');
const app = express();
const port = 4200;
const movie = [
    {
        id: '1',
        title: 'ADITU',
        producer: 'jusnoble',
        released: '2026',
        link: 'https://youtu.be/Ofm9CrqhR88?si=J2OAaoU-cwil_s6A',
    },
    {
        id: '2',
        title: 'vikings',
        producer: 'john',
        released: '2019',
        link: 'https://youtu.be/eEHgXGOdTF8?si=Iktz87DTHXbgbVZV',
    },
    {
        id: '3',
        title: 'FAAJA',
        producer: 'iteleDicon',
        released: '2026',
        link: 'https://youtu.be/bLS4JX8bZmo?si=KS7329692zv_R9Wn'
    },
    {
        id: '4',
        title: 'iyawo mi',
        producer: 'jusnoble',
        released: '2026',
        link: 'https://youtu.be/EcUhPdRXzek?si=voDBxXsQ0kOBqe8G'
    },
    {
        id: '5',
        title: 'ipile yoruba',
        producer: 'iteleDicon',
        released: '2026',
        link: 'https://youtu.be/U1sSyShlUfE?si=Sj4gl8UhQbE9KfEE'
    },
    {
        id: '6',
        title: 'AJIBOLA',
        producer: 'icon',
        released: '2000',
        link: 'https://youtu.be/bLS4JX8bZmo?si=KS7329692zv_R9Wn'
    },
    {
        id: '7',
        title: 'Aweja',
        producer: 'femi adebayo',
        released: '2026',
        link: 'https://youtu.be/0VIpKplrIIk?si=W1Q4SIItFMZYHe5j'
    },
    {
        id: '8',
        title: 'king',
        producer: 'iteleDicon',
        released: '2026',
        link: 'https://youtu.be/bLS4JX8bZmo?si=KS7329692zv_R9Wn'
    },
    {
        id: '9',
        title: 'seww',
        producer: 'vikes',
        released: '2026',
        link: 'https://youtu.be/bLS4JX8bZmo?si=KS7329692zv_R9Wn'
    },
    {
        id: '10',
        title: 'harmA',
        producer: 'john',
        released: '2026',
        link: 'https://youtu.be/bLS4JX8bZmo?si=KS7329692zv_R9Wn'
    },
    {
        id: '11',
        title: 'sent',
        producer: 'jibol',
        released: '2026',
        link: 'https://youtu.be/bLS4JX8bZmo?si=KS7329692zv_R9Wn'
    },
    {
        id: '12',
        title: 'FAAJA',
        producer: 'iteleDicon',
        released: '2026',
        link: 'https://youtu.be/bLS4JX8bZmo?si=KS7329692zv_R9Wn'
    },
    {
        id: '13',
        title: 'FAAJA',
        producer: 'iteleDicon',
        released: '2026',
        link: 'https://youtu.be/bLS4JX8bZmo?si=KS7329692zv_R9Wn'
    },
    {
        id: '14',
        title: 'FAAJA',
        producer: 'iteleDicon',
        released: '2026',
        link: 'https://youtu.be/bLS4JX8bZmo?si=KS7329692zv_R9Wn'
    },
    {
        id: '15',
        title: 'FAAJA',
        producer: 'iteleDicon',
        released: '2026',
        link: 'https://youtu.be/bLS4JX8bZmo?si=KS7329692zv_R9Wn'
    },
]

app.get('/', (req, res) =>{
    res.send('welcome to my Express server')
})

app.get('/about',(req, res) => {
    res.sendFile(__dirname + '/index.html');        
    console.log(__dirname);
    

})

app.get('/api', (req, res) => {
    res.json(movie)
})

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
    
})