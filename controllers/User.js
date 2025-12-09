import bcrypt from 'bcrypt'

// models
import User from '../models/User.js'
import Profile from '../models/Profile.js'

class UserController {

    static async users(req, res){

        try {
            const users = await User.findAll({attributes: ['id', 'email']})

            return res.status(200).json(users)

        } catch(err){
            return res.status(500).json({message: `Houve um erro no servidor: ${err}`})
        }

    }

    static async register(req, res){

        const {email, password} = req.body;

        if(!email){
            return res.status(400).json({message: "O campo email é obrigatório!"})
        }

        if(!password){
            return res.status(400).json({message: "O campo senha é obrigatório!"})
        }

        try {
            const searchUser = await User.findOne({where: {email: email}})

            if(searchUser){
                return res.status(409).json({message: "E-mail já cadastrado!"})
            }

            const salt = await bcrypt.genSalt(12);
            const passwordHash = await bcrypt.hash(password, salt)

            const user = {
                email,
                password: passwordHash
            }

            const userCreated = await User.create(user)
            
            await Profile.create({userId: userCreated.id})

            return res.status(201).json({message: "Usuário criado com sucesso!"})

        } catch (err){
            return res.status(500).json({message: `Erro no servidor: ${err}`})
        }

    }

    static async updateUser(req, res){
        
        const {email, emailUpdate} = req.body;

        if(!email){
            return res.status(400).json({message: "o campo email é obrigatório!"})
        }

        if(!emailUpdate){
            return res.status(400).json({message: "o campo emailUpdate é obrigatório!"})
        }

        try {
            const searchUser = await User.findOne({where: {email: email}})

            if(!searchUser){
                return res.status(404).json({message: `${email} não cadastrado!`})
            }

            await User.update({email: emailUpdate}, {where: {email: email}})

            return res.status(200).json({message: "Usuário atualizado com sucesso!"})

        } catch (err){
            return res.status(500).json({message: `Houve um erro no servidor: ${err}`})
        }

    
    }


}

export default UserController;