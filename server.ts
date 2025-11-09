import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import { connectDb } from './app/config/dbConnect';

import { router } from './app/router/user.routes';
import { taskRouter } from './app/router/task.routes';
import { categoryRouter } from './app/router/category.routes';
import { labelRouter } from './app/router/label.routes';
import { reminderRouter } from './app/router/reminder.routes';
import { reposrRouter } from './app/router/report.routes';

const app = express();
const PORT = process.env.PORT || 8500;

app.use(express.json());
app.use(express.urlencoded({ extended: true }))

// app.use(createDefaultRoles);

app.use(router)
app.use(taskRouter)
app.use(categoryRouter)
app.use(labelRouter)
app.use(reminderRouter)
app.use(reposrRouter)

connectDb.then(() => {
    app.listen(process.env.PORT, () => console.log(`Server is listening on port http://localhost:${process.env.PORT}`))
});
