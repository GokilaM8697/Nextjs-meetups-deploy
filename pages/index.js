import { MongoClient } from "mongodb";
import { Fragment, useEffect, useState } from "react";
import Head from "next/head";
import MeetupList from "../components/meetups/MeetupList";

// let DUMMY_MEETUP_LIST = [
//   {
//     id: "m1",
//     title: "First Meetup",
//     image:
//       "https://tse4.mm.bing.net/th/id/OIP.r-SIDxNVXRZ9DUqxGbdrmQHaE8?pid=Api&P=0&h=180",
//     address: "Some address 123, 12345",
//     description: "testing",
//   },
//   {
//     id: "m2",
//     title: "Second Meetup",
//     image:
//       "https://tse4.mm.bing.net/th/id/OIP.r-SIDxNVXRZ9DUqxGbdrmQHaE8?pid=Api&P=0&h=180",
//     address: "Some address 123, 12345",
//     description: "testing",
//   },
// ];

function HomePage(props) {
  // const [loadedList, setLoadedList] = useState([]);
  // useEffect(() => {
  //   setLoadedList(DUMMY_MEETUP_LIST);
  // }, []);
  //console.log(props.meetupsList);
  return (
    <Fragment>
      <Head>
        <title>React Meetups</title>
        <meta
          name="description"
          content="Browse a huge list of react meetups"
        />
      </Head>
      <MeetupList meetups={props.meetupsList}></MeetupList>
    </Fragment>
  );
}
// execute before component in prerendering
//This helps us to avoid 2 component rerender cycle since when we use useeffect at first it will not get loaded only component func executes. in second component excution only useEffect wii be executed
//it always return obj with props property which is the value we pass to component
//will executes in build process and prerender all the data
export async function getStaticProps() {
  //we can also fetch details from api here
  //since it is executed only on server side and not exposed to client side bundle we can directly access db here
  const client = await MongoClient.connect(
    "mongodb+srv://sangkokigm1_db_user:kokiMondodb@cluster0.yi2fnsh.mongodb.net/test?appName=Cluster0",
  );
  const db = client.db();
  const meetupsCollection = db.collection("meetups");
  const meetups = await meetupsCollection.find().toArray();
  client.close();
  //since id is generated as some complex obj in db we are mapping values indv
  //console.log(meetups);
  // const meetupList =
  return {
    props: {
      meetupsList: meetups.map((meetup) => ({
        title: meetup.title,
        address: meetup.address,
        image: meetup.image,
        description: meetup.description,
        id: meetup._id.toString(),
      })),
    },
    revalidate: 5,
  };
}
//revalidate will prerender the page every given seconds and replace the old prerendered data to updated one so that ur page doesnot have old pregenerated data

//runs only on server and not executes in build process. but will always executed after deployment whenever there is a incoming request
//since it runs on server . we may use logics which we do not want to expose to user such as credential
//context will also be received in getStaticProps
// export async function getServerSideProps(context) {
//   const req = context.req;
//   const res = context.res;
//   ////we can also fetch details from api here
//   return {
//     props: {
//       meetups: DUMMY_MEETUP_LIST,
//     },
//   };
// }

export default HomePage;
