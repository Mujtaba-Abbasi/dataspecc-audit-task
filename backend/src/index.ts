import express from 'express';
import cors from 'cors';
import usersRouter from './routes/users';

const app = express();
const PORT = 4001;

app.use(cors({ origin: 'http://localhost:3001' }));
app.use(express.json());

// TODO: import and register your audit middleware here (mutating routes only)

app.use('/users', usersRouter);

// TODO: import and register audit routes here

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
