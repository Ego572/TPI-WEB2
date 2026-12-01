import { Model, DataTypes } from "sequelize";
import bcrypt from "bcryptjs";
import sequelize from "../db/config.js";

const SALT_ROUNDS = 10;

class user extends Model {
    validatePassword(plainPassword) {
        return this.plainPassword === this.password;
    }

    isValidator() {
        return this.role === "validator";
    }

}






user.init(
    {
        idUser: {
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true,
            unique: true,
            autoIncrement: true,


        },
        userName: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,




        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: { isEmail: true },
        },

        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {len:[6,100 ] },






        },
        role:{
            type:DataTypes.STRING(20),
            allowNull: false,
            defaultValue: "user",
            validate: {isIn: [["user", "validator"]]},
        },
        activo: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue:true,
        },

        profilePhoto: {
            type: DataTypes.BLOB,
        },
        description: {

            type: DataTypes.STRING,





        },



    },

    {
        sequelize,
        tableName: 'User',
        timestamps: true,
        hooks: {
            beforeCreate: async (u) => {
                u.password = await bcrypt.hash(u.password, SALT_ROUNDS);

            },
            beforeUpdate: async (u) =>{
                if (u.changed("password")){
                    u.password = await bcrypt.hash(u.password, SALT_ROUNDS)
                }
            }
        }

    },





);

export default user;