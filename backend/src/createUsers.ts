import bcrypt from "bcryptjs";
import pool from "./db/connection";

const createUsers = async () => {
    const password = "Password123";
    const passwordHash = await bcrypt.hash(password, 10);

    const users = [
        ["Admin User", "admin@fundsroom.com", "ADMIN"],
        ["Sales User", "sales@fundsroom.com", "SALES"],
        ["Warehouse User", "warehouse@fundsroom.com", "WAREHOUSE"],
        ["Accounts User", "accounts@fundsroom.com", "ACCOUNTS"]
    ];

    for (const [name, email, role] of users) {
        await pool.query(
            `INSERT IGNORE INTO users (name, email, password_hash, role)
             VALUES (?, ?, ?, ?)`,
            [name, email, passwordHash, role]
        );
    }

    console.log("Users created successfully");

    await pool.end();
};

createUsers();