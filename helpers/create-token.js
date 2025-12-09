import jwt from 'jsonwebtoken'

const createToken = (user, req, res) => {

    const token = jwt.sign({
        id: user.id,
        email: user.email
    }, 'minhasecretkey')

    return res.status(200).json({message: "Login realizado com sucesso!", token: `Seu token: ${token}`})
}

export default createToken;