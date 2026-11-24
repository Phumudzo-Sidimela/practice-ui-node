import express from 'express';
import weatherRoutes from './routes/weather.routes';
import {errorHandler} from './middleware/error.middleware.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api', weatherRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: "NOT_FOUND",
        message: "Endpoint not found."
    });
});

app.use(errorHandler);

app.listen(PORT, () =>{
    console.log(`Server running at http://localhost:${PORT}`);
});