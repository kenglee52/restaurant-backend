import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes"
import unitRoutes from "./routes/unit.routes";
import categoryRoutes from "./routes/category.routes";
import employeeRoutes from "./routes/employee.routes";
import menuRoutes from "./routes/menu.routes";
import orderRoutes from "./routes/order.routes";
import receiptRoutes from "./routes/receipt.routes";
import roleRoutes from "./routes/role.routes";
import tableRoutes from "./routes/table.routes";
import userRoutes from "./routes/user.routes";

const app = express();
app.use(cors())
app.use(express.json());
app.use(express.urlencoded({extended: true}));


app.use("/api/auth", authRoutes);
app.use("/api", unitRoutes);
app.use("/api", categoryRoutes);
app.use("/api", employeeRoutes);
app.use("/api", menuRoutes);
app.use("/api", orderRoutes);
app.use("/api", receiptRoutes);
app.use("/api", roleRoutes);
app.use("/api", tableRoutes);
app.use("/api", userRoutes);

export default app;