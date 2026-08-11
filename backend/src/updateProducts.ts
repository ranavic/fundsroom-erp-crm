import pool from "./db/connection";

const updateProducts = async () => {
    try {
        console.log("Updating product names...");
        
        const [result] = await pool.query(
            `UPDATE products SET name = 'test 1' WHERE id = 32;`
        );
        
        console.log("Update result:", result);

        // Fetch to verify
        const [rows] = await pool.query("SELECT id, name FROM products");
        console.log("Current Products in DB:", rows);

    } catch (err) {
        console.error("Error updating products:", err);
    } finally {
        await pool.end();
    }
};

updateProducts();
