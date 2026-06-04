import express from 'express';
import productRoutes from './routes/productRoute';

const app = express();
const PORT = 3000;


app.use(express.json());


app.use('/api', productRoutes);


app.listen(PORT, () => {
    console.log(`Server : http://localhost:${PORT}`);
});