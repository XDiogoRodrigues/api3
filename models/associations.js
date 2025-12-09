import User from './User.js'
import Profile from './Profile.js'
import Post from './Post.js'

// User tem um Profile
User.hasOne(Profile, {
    foreignKey: 'userId',
    as: 'profile'
})

Profile.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user'
})


// User tem muitos Post
User.hasMany(Post, {
    foreignKey: 'userId',
    as: 'posts'
})

Post.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user'
})

