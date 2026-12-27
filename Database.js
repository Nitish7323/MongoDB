const { MongoClient } = require("mongodb");

const url = "mongodb+srv://nitishkumar7323880_db_user:JfhTySstLpPadg37@cluster0.fohj5c4.mongodb.net/test";

const client = new MongoClient(url);

const dbName = "HelloMongodb";

async function main(){
    await client.connect();
    console.log("Connected sucessfully to server");
    const db = client.db(dbName);
    const collection = db.collection("Database");

    const database = {
        name: "MongoDB",
        type: "Database",
    };

    // const insertResult = await collection.insertMany([database]);
    // console.log('Inserted documents =>', insertResult);
    
    // read
    const findResult = await collection.find({}).toArray();
    console.log("Found documents =>", findResult);

    // const updateResult = await collection.updateOne({ name: "MongoDB" }, { $set: { type: "NoSQL Database" } });
    // console.log('Updated documents =>', updateResult);

    // const deleteResult = await collection.deleteMany([{ name: "MongoDB" }]);
    // console.log('Deleted documents =>', deleteResult);
    return "done.";


    
}

main()
    .then(console.log)
    .catch(console.error)
    .finally(()=> client.close());