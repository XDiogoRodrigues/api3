import db from '../db/config.js'

import { DataTypes } from 'sequelize'

const Profile = db.define("Profile", {

    name: {
        type: DataTypes.STRING(255),
        allowNull: true,
    },

    surname: {
        type: DataTypes.STRING(255),
        allowNull: true,
    },

    city: {
        type: DataTypes.STRING(255),
        allowNull: true,

    },

    number: {
        type: DataTypes.STRING(255),
        allowNull: true,
    },
    neighborhood: {
        type: DataTypes.STRING(255)
    }

})

export default Profile;