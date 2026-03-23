import { Fragment } from "react/jsx-runtime";
import MeetupDetails from "../../components/meetups/meetupDetails";
import { MongoClient, ObjectId } from "mongodb";
import Head from "next/head";

function MeetupDetailsPage(props) {
  return (
    <Fragment>
      <Head>
        <title>{props.meetupData.title}</title>
        <meta name="description" content={props.meetupData.title} />
      </Head>
      <MeetupDetails meetup={props.meetupData}></MeetupDetails>
    </Fragment>
  );
}

//getStaticProps in dynamic page always should have getStaticPaths function when getStaticProps used
//in getstaticpath func we should return all the id in the dynamic page
//if fallback is true it will dynamically add the page that is not mentioned here if false it will give 404 error say for ../m3 path
export async function getStaticPaths() {
  //console.log("getstaticprops");
  const client = await MongoClient.connect(
    "mongodb+srv://sangkokigm1_db_user:kokiMondodb@cluster0.yi2fnsh.mongodb.net/?appName=Cluster0",
  );
  const db = client.db();
  const meetupsIdCollection = db.collection("meetups");
  const result = await meetupsIdCollection.find({}, { _id: 1 }).toArray();
  //const meetups = await meetupsIdCollection.find().toArray();
  // const meetupIdArray = result.map((meetup) => ({
  //   params: { meetupId: meetup._id.toString() },
  // }));
  client.close();
  //fallback true or blocking means we are telling not to display 404 since there maybe more valid pages
  // if true it will show empty page until receives data
  //if blocking it will not show anything only loads after receives data
  // if false -- it will show 404 not found error page if any othe page(/meetId) other than the id mentioned below is accessed
  return {
    fallback: "blocking",
    paths: result.map((meetup) => ({
      params: { meetupId: meetup._id.toString() },
    })),
  };
}
export async function getStaticProps(context) {
  const meetupId = context.params.meetupId;
  console.log(meetupId);
  // in getStaticProps context received is a url data and meetupId is the one we give in square bracket
  const client = await MongoClient.connect(
    "mongodb+srv://sangkokigm1_db_user:kokiMondodb@cluster0.yi2fnsh.mongodb.net/?appName=Cluster0",
  );
  const db = client.db();
  const meetupsCollection = db.collection("meetups");
  const meetupDetails = await meetupsCollection.findOne({
    _id: new ObjectId(meetupId),
  });

  client.close();
  return {
    props: {
      meetupData: {
        title: meetupDetails.title,
        address: meetupDetails.address,
        image: meetupDetails.image,
        description: meetupDetails.description,
        id: meetupDetails._id.toString(),
      },
    },
  };
}

export default MeetupDetailsPage;
