const getToken = (req, res) => {
    const authToken = req.headers.authorization;

    if(!authToken){
        return res.status(401).json({message: "Token não fornecido!"})
    }

    const token = authToken.split(' ')[1]

    return token;

}

export default getToken;