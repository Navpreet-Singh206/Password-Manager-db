const express = require('express')
const { MongoClient,ObjectId } = require('mongodb');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config()



// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'Pass-OP';
const app = express()
const port = 3000
app.use(cors());
app.use(bodyParser.json());

//getting the docs from the db
app.get('/', async (req, res) => {

await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(dbName);
  const collection = db.collection('passwords');
const findResult = await collection.find({}).toArray();
console.log('Found documents =>', findResult);
  res.send  (findResult)
})

//save the docs to db
app.post('/', async (req, res) => {
let passwords = req.body;

if(passwords._id){
  delete passwords._id;
}


await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(dbName);
  const collection = db.collection('passwords');
const findResult = await collection.insertOne(passwords);
console.log('Found documents =>', findResult);
  res.send({success:"true",result:findResult});
})

app.delete('/', async (req, res) => {
let {id} = req.body;
await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(dbName);
  const collection = db.collection('passwords');
const findResult = await collection.deleteOne({id});
console.log('Found documents =>', findResult);
  res.send({success:"true",result:findResult});
})


app.put('/', async (req, res) => {
  try {
    const { _id, ...updates } = req.body;
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('passwords');

    await collection.updateOne(
      { _id: new ObjectId(_id) },
      { $set: updates },
      { upsert: false }
    );

    // Fetch the updated doc
    const updatedDoc = await collection.findOne({ _id: new ObjectId(_id) });

    // Send only safe fields
    res.json({
      id: updatedDoc._id.toString(),
      site: updatedDoc.site,
      firstName: updatedDoc.firstName,
      lastName: updatedDoc.lastName,
      password: updatedDoc.password
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update failed" });
  }
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

