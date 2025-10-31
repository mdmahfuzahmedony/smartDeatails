const express = require("express");
const app = express();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const cors = require("cors");
const port = process.env.PORT || 9000;

//middleware
app.use(cors());
app.use(express.json());

const uri =
  "mongodb+srv://smartDetails:1ZwmoBfWKI1k7Y3z@cluster0.awjlwox.mongodb.net/?appName=Cluster0";

app.get("/", (req, res) => {
  res.send("smart deatis server start");
});

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();
    const myDB = client.db("smart_DB");
    const ProductColl = myDB.collection("products");

    //findone
    app.get("/products/:id", async(req,res)=>{
      const id= req.params.id;
      const quere = {_id:new ObjectId(id)}
      const result = await ProductColl.findOne(quere)
      res.send(result)


    })

    //product get
    app.get("/products", async(req,res)=>{

      const cursor  = ProductColl.find();
      const result = await cursor.toArray()
      res.send(result)
    })

    //product add

    app.post("/products", async (req, res) => {
      const newProudct = req.body;
      const result = await ProductColl.insertOne(newProudct);
      res.send(result);
    });

    //patch

    app.patch("/products/:id", async (req, res) => {
      const id = req.params.id;
      const updateProducts = req.body;
      const quere = { _id: new ObjectId(id) };
      const update = {
        $set: {
          name: updateProducts.name,
          age: updateProducts.price,
        },
      };
      const result = await ProductColl.updateOne(quere, update);
      res.send(result);
    });

    //product delate

    app.delete("/products/:id", async (req, res) => {
      const id = req.params.id;
      const query = {
        _id: new ObjectId(id),
      };
      const result = await ProductColl.deleteOne(query);
      res.send(result);
    });

    await client.db("admin").command({
      ping: 1,
    });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
