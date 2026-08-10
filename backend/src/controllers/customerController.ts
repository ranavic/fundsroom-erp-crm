import { Request, Response } from "express";
import pool from "../db/connection";

const createCustomer = async (req: Request, res: Response) => {
    try {
        const {
            name,
            mobile,
            email,
            business_name,
            gst_number,
            customer_type,
            address,
            status,
            follow_up_date,
            notes
        } = req.body;

        if (
            !name ||
            !mobile ||
            !business_name ||
            !customer_type ||
            !address
        ) {
            return res.status(400).json({
                message: "Required customer fields are missing"
            });
        }

        const [result] = await pool.query(
            `INSERT INTO customers
            (name, mobile, email, business_name, gst_number,
             customer_type, address, status, follow_up_date, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                name,
                mobile,
                email || null,
                business_name,
                gst_number || null,
                customer_type,
                address,
                status || "Lead",
                follow_up_date || null,
                notes || null
            ]
        );

        res.status(201).json({
            message: "Customer created successfully",
            customerId: (result as any).insertId
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to create customer"
        });
    }
};
const getCustomers = async (req: Request, res: Response) => {
    try {
        const { search, status, customer_type } = req.query;

        let query = `
            SELECT *
            FROM customers
            WHERE 1 = 1
        `;

        const values: any[] = [];

        if (search && typeof search === "string" && search.trim() !== "") {
            query += `
                AND (
                    name LIKE ?
                    OR mobile LIKE ?
                    OR email LIKE ?
                    OR business_name LIKE ?
                )
            `;

            const searchValue = `%${search.trim()}%`;

            values.push(
                searchValue,
                searchValue,
                searchValue,
                searchValue
            );
        }

        if (status && typeof status === "string" && status.trim() !== "") {
            query += " AND status = ?";
            values.push(status.trim());
        }

        if (customer_type && typeof customer_type === "string" && customer_type.trim() !== "") {
            query += " AND customer_type = ?";
            values.push(customer_type.trim());
        }

        query += " ORDER BY created_at DESC";

        const [rows] = await pool.query(query, values);

        return res.status(200).json(rows);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to fetch customers"
        });
    }
};


const getCustomerById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const [rows] = await pool.query(
            "SELECT * FROM customers WHERE id = ?",
            [id]
        );

        const customers = rows as any[];

        if (customers.length === 0) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        return res.status(200).json(customers[0]);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to fetch customer detail"
        });
    }
};

const updateCustomer = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const {
            name,
            mobile,
            email,
            business_name,
            gst_number,
            customer_type,
            address,
            status,
            follow_up_date,
            notes
        } = req.body;

        const [existing] = await pool.query(
            "SELECT * FROM customers WHERE id = ?",
            [id]
        );

        const customers = existing as any[];

        if (customers.length === 0) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        const current = customers[0];

        await pool.query(
            `UPDATE customers
             SET name = ?,
                 mobile = ?,
                 email = ?,
                 business_name = ?,
                 gst_number = ?,
                 customer_type = ?,
                 address = ?,
                 status = ?,
                 follow_up_date = ?,
                 notes = ?
             WHERE id = ?`,
            [
                name !== undefined ? name : current.name,
                mobile !== undefined ? mobile : current.mobile,
                email !== undefined ? email : current.email,
                business_name !== undefined ? business_name : current.business_name,
                gst_number !== undefined ? gst_number : current.gst_number,
                customer_type !== undefined ? customer_type : current.customer_type,
                address !== undefined ? address : current.address,
                status !== undefined ? status : current.status,
                follow_up_date !== undefined ? follow_up_date : current.follow_up_date,
                notes !== undefined ? notes : current.notes,
                id
            ]
        );

        return res.status(200).json({
            message: "Customer updated successfully"
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to update customer"
        });
    }
};

export { createCustomer, getCustomers, getCustomerById, updateCustomer };