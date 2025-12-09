import express from 'express'

import bcrypt from 'bcrypt'

import conn from './db/config.js'

// models
import User from './models/User.js'
import Profile from './models/Profile.js'
import Post from './models/Post.js'

// associations
import './models/associations.js'

// helpers
import createToken from './helpers/create-token.js'


// routers
import userRouters from './routers/UserRouter.js'
import profileRouters from './routers/ProfileRouter.js'
import postRouters from './routers/PostRouter.js'

const app = express()

app.use(express.json());

const port = 7000;

app.post('/login', async (req, res) => {

    const {email, password} = req.body;

    if(!email){
        return res.status(400).json({message: "O campo email é obrigatório!"})
    }

    if(!password){
        return res.status(400).json({message: "O campo password é obrigatório!"})
    }

    try {

        const searchUser = await User.findOne({where: {email: email}})

        if(!searchUser){
            return res.status(404).json({message: "E-mail não cadastrado!"})
        }

        const comparePassword = await bcrypt.compare(password, searchUser.password)

        if(!comparePassword){
            return res.status(401).json({message: "Senha inválida!"})
        }
        
        createToken(searchUser, req, res);

    } catch (err){
        return res.status(500).json({message: `Houve um erro: ${err}`})
    }


})

app.use('/users', userRouters);
app.use('/profiles', profileRouters)
app.use('/posts', postRouters)


conn.sync().then(() => {
    console.log('Conectou ao banco de dados!')
    app.listen(port, () => {
        console.log(`Servidor rodando na porta: ${port} 🚀🚀🚀`)
    })
}).catch(error => console.log(`Houve um erro: ${error}`))
