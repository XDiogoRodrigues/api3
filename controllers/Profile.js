import Profile from '../models/Profile.js'

class ProfileController {

    static async updateProfile(req, res) {
        const {name, surname, city, number, neighborhood, userId} = req.body;

        if(!name){
            return res.status(400).json({message: "O campo nome é obrigatório!"})
        }

        if(!surname){
            return res.status(400).json({message: "O campo sobrenome é obrigatório!"})
        }

        if(!city){
            return res.status(400).json({message: "O campo cidade é obrigatório!"})
        }

        if(!number){
            return res.status(400).json({message: "O campo número é obrigatório!"})
        }

        if(!neighborhood){
            return res.status(400).json({message: "O campo bairro é obrigatório!"})
        }

        if(!userId){
            return res.status(400).json({message: "O campo id do usuário é obrigatório!"})
        }

        if(isNaN(userId)){
            return res.status(400).json({message: "O ID precisa ser um número!"})
        }

        if(userId <= 0){
            return res.status(400).json({message: "O ID precisar ser um número inteiro positivo!"})
        }

        const searchProfile = await Profile.findOne({userId: userId})

        if(!searchProfile){
            return res.status(409).json({message: "Usuário não possui cadastro!"})
        }

        const profile = {
            name,
            surname,
            city,
            number,
            neighborhood,
            userId
        }

        try {
            await Profile.update(profile, {where: { userId: userId}})

            return res.status(201).json({message: "Dados do perfil do usuário atualizado com sucesso!"})

        } catch (err){
            return res.status(500).json({message: `Houve um erro: ${err}`})
        }
    }

    static async profiles(req, res){
        const profiles = await Profile.findAll({attributes: {
            exclude: ['createdAt', 'updatedAt']
        }})

        return res.status(200).json(profiles)
    }
}


export default ProfileController;