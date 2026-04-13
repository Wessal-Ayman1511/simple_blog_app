import { DataTypes } from "sequelize";
import { sequelize } from "../connections.js";



export const User = sequelize.define( "user",{
    userName: {
        field: "user_name",
        type: DataTypes.STRING,
        allowNull: false,
        validate : {
            notNull: true,
            notEmpty: true
        }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            notNull: true,
            isEmail: true
        },
        set(value){
            this.setDataValue("email", value.toLowerCase())
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
            notNull: true
        }
    },
    dob: {
        type: DataTypes.DATEONLY,
        set(value){
            let dateOfBirth = new Date(value).getFullYear()
            let dateOfNow = new Date().getFullYear()
            this.setDataValue('age', dateOfNow - dateOfBirth)
            this.setDataValue('dob', value)
        }
    },
    age :{
        type: DataTypes.INTEGER
    },
    role: {
        type: DataTypes.ENUM('user', 'admin'),
        defaultValue: 'user'
    }
})