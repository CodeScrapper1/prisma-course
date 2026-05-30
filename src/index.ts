import "dotenv/config";
import express from "express";
import user from "./routes/user.router"
import post from "./routes/post.router"
 
const app  = express();
const PORT = process.env.PORT || 3000;
 
// ── Middleware ────────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
 

// ── API Routes ────────────────────────────────────────────────────────────────
app.use("/api", user);
app.use("/api", post);
 
// ── Start Server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Server running at http://localhost:${PORT}`);
});
 
export default app;