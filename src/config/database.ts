import { Pool } from 'pg';

const pool = new Pool({
    user: 'postgres',         
    host: 'localhost',         
    database: 'StockProducts',      
    password: '134679', 
    port: 5432,                
});

export default pool;