import "dotenv/config";
import bcrypt from "bcryptjs";
import sequelize from "../db/config.js";

const [rows] = await sequelize.query(`SELECT "idUser", "password" FROM "User"`);

for (const r of rows) {
    if (r.password.startsWith("$2")) continue; 
    const hash = await bcrypt.hash(r.password, 10);
    await sequelize.query(
        `UPDATE "User" SET "password" = :hash WHERE "idUser" = :id`,
        { replacements: { hash, id: r.idUser } }
    );
}

console.log("Contraseñas hasheadas");
await sequelize.close();