import db from '../db/config.js'

import { DataTypes } from 'sequelize'

const Post = db.define("Post", {

    text: {
        type: DataTypes.TEXT,
        allowNull: false,
    }
})

export default Post;