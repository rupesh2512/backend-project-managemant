import dotenv from "dotenv"
import app from "./app.js"
import connectDB from "./db/index.js"

dotenv.config({
    Path:"./.env"
});


const port = process.env.PORT || 3000;


connectDB().then(() => {
    console.log("✅✅Database connected");
}).catch((error) => {
    console.log("❌Database connection failed", error);
    process.exit(1);
})

app.listen(port, () => {
    console.log(` app listening 👂👂on port http://localhost:${port}`);
});

