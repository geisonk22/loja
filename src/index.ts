import express from "express";
import fileUpload from "express-fileupload";
import { engine } from "express-handlebars";

import logger from "./milddlewares/logger";
import router from "./router/router";
import getEnv from "./utils/getEnv";
import helpers from "./views/helpers/helpers";

const app = express();
const env = getEnv();

console.log(env.NODE_ENV);
console.log(typeof process.env.PORT);
console.log(typeof env.PORT);

const PORT = env.PORT;

app.engine(
  "handlebars",
  engine({
    helpers,
    partialsDir: `${process.cwd()}/src/views/partials`,
  }),
);
app.set("view engine", "handlebars");
app.set("views", `${process.cwd()}/src/views`);

app.use(logger("completo"));
app.use(fileUpload());

app.use("/js", express.static(`${process.cwd()}/public/js`));
app.use("/css", express.static(`${process.cwd()}/public/css`));
app.use("/img", express.static(`${process.cwd()}/public/img`));
app.use("/pdf", express.static(`${process.cwd()}/public/pdf`));

app.use(router);

app.listen(PORT, () => {
  console.log(`Serve running on port ${PORT}.`);
});
