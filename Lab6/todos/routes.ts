import model from "./model";

export default function TodoRoutes(app) {
  // GET /lab6/todos, or /lab6/todos?completed=true to filter.
  app.get("/lab6/todos", async (req, res) => {
    const { completed } = req.query;
    const filter = completed === undefined ? {} : { completed: completed === "true" };
    res.json(await model.find(filter));
  });
  app.get("/lab6/todos/:id", async (req, res) => {
    res.json(await model.findById(req.params.id));
  });
  app.post("/lab6/todos", async (req, res) => {
    res.json(await model.create(req.body));
  });
  app.put("/lab6/todos/:id", async (req, res) => {
    await model.updateOne({ _id: req.params.id }, { $set: req.body });
    res.json(await model.findById(req.params.id));
  });
  app.delete("/lab6/todos/:id", async (req, res) => {
    const status = await model.deleteOne({ _id: req.params.id });
    res.send(status);
  });
}
