import express from 'express';
import pg from 'pg';



const app = express();
app.use(express.json());

// Read config
const pool = new pg.Pool({ connectionTimeoutMillis: 3000 });
pool.on('error', (err) => {
    console.error('db connection lost', err.message)
})
const PORT = process.env.PORT || 3355;



app.get("/health", async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ status: "ok" });

    } catch {
        res.status(503).json({ status: "up down"})
    }
});

app.get("/api/items", async(req, res) => {
    const { rows } = await pool.query('SELECT id, name, price FROM items ORDER BY id ASC');
    res.json(rows);
});

app.post("/api/items", async (req, res) => {

    const { rows } = await pool.query('INSERT INTO items (name, price) VALUES ($1, $2) RETURNING *', [req.body.name, req.body.price]);
    res.status(201).json(rows[0])
})


app.listen(PORT, () => {
    console.log(`server run on port ${PORT}`)
})


async function initDb() {
    while (true) {
        try {
            await pool.query('CREATE TABLE IF NOT EXISTS items (id serial PRIMARY KEY, name text NOT NULL, price int NOT NULL)')
            console.log('db ready')
            return
        } catch(err) {
            console.error('db not ready, retry in 3s:', err.message);
            await new Promise(r => setTimeout(r, 3000));
        }
    }

}


initDb()