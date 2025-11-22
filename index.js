import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "test",
  password: "Qwsx@123",
  port: 3001,
});
db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let items = [
  { id: 1, title: "Buy milk" },
  { id: 2, title: "Finish homework" },
];

app.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM items ORDER BY id ASC");

  items = result.rows;
  res.render("index.ejs", {
    listTitle: "Today",
    listItems: items,
  });
});

app.post("/add", async (req, res) => {
  const item = req.body.newItem;
  try {
    await db.query("INSERT INTO items (title) VALUES ($1) RETURNING *", [title]);
    console.log("Item added to DB:");
    res.redirect("/");
  } catch (err) {
    console.log(err);
  }


});

app.post("/edit", async (req, res) => {
  console.log(req.body);
  const item = req.body;
  try {
    await db.query("Update items set title = ($1) where id = $2", [item.updatedItemTitle, item.updatedItemId]);
    res.redirect("/");
  } catch (error) {
    console.log(error);
  }

});

app.post("/delete", async (req, res) => {
  console.log(req.body);
  const itemId = req.body.deleteItemId;
  try {
    await db.query("DELETE FROM items WHERE id = $1", [itemId]);
    res.redirect("/");
  } catch (error) {
    console.log(error);
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
