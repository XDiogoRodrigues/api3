import Post from '../models/Post.js'

class PostController {

    static async createPost(req, res){

        const text = req.body.text;

        if(!text){
            return res.status(400).json({message: "O campo texto é obrigatório!"})
        }

        try {

            const post = {
                text,
                userId: req.user.id
            }

            await Post.create(post)

            return res.status(201).json({message: "Post criado com sucesso!"})
           
        } catch (err){
            return res.status(500).json({message: `Houve um erro: ${err}`})

        }

    }

    static async updatePost(req, res){
        const {text, id} = req.body;

        if(!text){
            return res.status(400).json({message: "O campo texto é obrigatório!"})
        }

        if(!id){
            return res.status(400).json({message: "O campo id é obrigatório!"})
        }

        if(isNaN(id)){
            return res.status(400).json({message: "O campo id precisar ser um número!"})
        }

        if(id <= 0){
            return res.status(400).json({message: "O campo id precisar ser um número inteiro positivo!"})
        }

        try {
            const searchPost = await Post.findOne({where: {id: id}})

            if(!searchPost){
                return res.status(404).json({message: "Postagem com este id não existe!"})
            }

            await Post.update({text: text}, {where: {id: id}})

            return res.status(200).json({message: "Post atualizado com sucesso!"})

        } catch (err){
            return res.status(500).json({message: `Houve um erro: ${err}`})
        }
    }

    static async deletePost(req, res){

        const postId = req.body.postId;

        if(!postId){
            return res.status(400).json({message: "O campo postId é obrigatório!"})
        }

        if(isNaN(postId)){
            return res.status(400).json({message: "O postId precisa ser um número!"})
        }

        if(postId <= 0){
            return res.status(400).json({message: "O postId precisa ser um número inteiro maior que 0!"})
        }

        try {
            const searchPost = await Post.findOne({where: {id: postId}})

            if(!searchPost){
                return res.status(404).json({message: "Não existe post com esse ID!"})
            }
            
            await Post.destroy({where: {id: postId}})

            return res.status(200).json({message: "Post excluído com sucesso!"})

        } catch (err){
            return res.status(500).json({message: `Houve um erro: ${err}`})
        }
    }

}

export default PostController;