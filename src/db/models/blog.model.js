import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connections.js";
import { User } from "./user.model.js";

export const Blog = sequelize.define("blog", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notNull: { args: false, msg: "title required" },
      notEmpty: { args: false, msg: "title can't be empty" },
      len: { args: [2, 255], msg: "length must be between 2 and 255" },
    },
  },
  content: {
    type: DataTypes.STRING(),
    allowNull: false,
    validate: {
      notNull: { args: false, msg: "content required" },
      notEmpty: { args: false, msg: "content can't be empty" },
      len: {
        args: [2, 1000],
        msg: "content length must be between 2 and 1000",
      },
    },
  },

}, {paranoid: true});

Blog.belongsTo(User, {onDelete: 'CASCADE', foreignKey: {name: "user_id", allowNull: false}})
User.hasMany(Blog,  {onDelete: 'CACSADE', foreignKey: {name: "user_id", allowNull: false}})

// you can do this manully 
//   userId: {
//     field: "user_id",
//     type: DataTypes.INTEGER,
//     allowNull: false,
//     refernces: {
//       model: User,
//       key: "id",
//     },
//   },