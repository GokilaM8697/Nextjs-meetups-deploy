import { MongoClient } from "mongodb";

async function handler(req, res) {
  if (req.method === "POST") {
    const data = req.body;
    //const { title, image, address, description } = data;
    console.log(data);
    //try {
    const client = await MongoClient.connect(
      "mongodb+srv://sangkokigm1_db_user:kokiMondodb@cluster0.yi2fnsh.mongodb.net/?appName=Cluster0",
    );
    const db = client.db();
    const meetupscollection = db.collection("meetups");
    const result = await meetupscollection.insertOne(data);
    console.log(result);
    client.close();

    res.status(201).json({ message: "meetup inserted!" });
    // } catch (err) {
    //   throw new Error("Error occured");
    // }
  }
}
export default handler;
