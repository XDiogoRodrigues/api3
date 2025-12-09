import jwt from 'jsonwebtoken'
import getToken from '../helpers/get-token.js'

const verifyToken = async (req, res, next) => {

    const token = getToken(req, res)

    try {
        const decoded = jwt.verify(token, 'minhasecretkey')

        req.user = decoded

        next();

    } catch (err){
        return res.status(500).json({message: `Houve um erro: ${err}`})
    }
}

export default verifyToken;