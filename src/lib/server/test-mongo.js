import { MongoClient } from 'mongodb';

const uri = "mongodb+srv://nimishabora_db_user:mSkppFPzTyaiOFAU@todoapp.fgmewmt.mongodb.net/?retryWrites=true&w=majority&appName=ToDoApp";

try {
    const client = new MongoClient(uri);

    await client.connect();

    console.log("✅ Connected successfully!");

    const db = client.db("taskwell");

    const collections = await db.listCollections().toArray();

    console.log(collections);

    await client.close();
} catch (error) {
    console.error("Connection failed:");
    console.error(error);
}