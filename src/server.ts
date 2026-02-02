// const express = require("express")
// const app = express

// const PORT = 3000

// app.listen(PORT, ()=>{
//     console.log("Server Started")
// })

// npm i -D typescript ts-node-dev @types/node @types/express developer dependencies install krti h 
import App from "./app";

const app = new App();

app.app.listen(app.port, () => {
  console.log(`Server running on port ${app.port}`);
});


