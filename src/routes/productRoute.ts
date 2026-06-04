import { Router, Request, Response } from 'express';
import pool from '../config/database'; 

const router = Router();

router.get('/products', async (req: Request, res: Response) => {
    try {
        const result = await pool.query('SELECT * FROM products ORDER BY id ASC');
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'ບໍ່ສາມາດດຶງຂໍ້ມູນສິນຄ້າໄດ້' });
    }
});


router.post('/products', async (req: Request, res: Response) => {
    const { name, sku, description, price, quantity } = req.body;

    if (!name || !sku) {
        res.status(400).json({ error: 'ກະລຸນາກອກຊື່ສິນຄ້າ ແລະ SKU' });
        return; 
    }

    const queryText = `
        INSERT INTO products (name, sku, description, price, quantity)
        VALUES ($1, $2, $3, $4, $5) RETURNING *;
    `;
    const values = [name, sku, description || '', price || 0, quantity || 0];

    try {
        const result = await pool.query(queryText, values);
        res.status(201).json({ message: 'ເພີ່ມສິນຄ້າສຳເລັດ', product: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'ບໍ່สามารถເພີ່ມສິນຄ້າໄດ້ (SKU ອາດຈະຊ້ຳ)' });
    }
});


router.put('/products/:id', async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, price, quantity } = req.body;

    const queryText = `
        UPDATE products 
        SET name = $1, price = $2, quantity = $3 
        WHERE id = $4 RETURNING *;
    `;
    const values = [name, price, quantity, id];

    try {
        const result = await pool.query(queryText, values);
        
        if (result.rows.length === 0) {
            res.status(404).json({ error: 'ບໍ່ພົບສິນຄ້ານີ້ໃນລະບົບ' });
            return;
        }

        res.status(200).json({ message: 'ສຳເລັດ', product: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'ບໍ່ສາມາດອັບເດດຂໍ້ມູນສິນຄ້າໄດ້' });
    }
});


router.delete('/products/:id', async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);

        if (result.rows.length === 0) {
            res.status(404).json({ error: 'ບໍ່ພົບສິນຄ້ານີ້ໃນລະບົບ' });
            return;
        }

        res.status(200).json({ message: 'ລຶບສິນຄ້າອອກຈາກລະບົບສຳເລັດ', product: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'ບໍ່ສາມາດລຶບຂໍ້ມູນສິນຄ້າໄດ້' });
    }
});

export default router;