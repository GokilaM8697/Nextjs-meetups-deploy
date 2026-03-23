import { Fragment } from "react/jsx-runtime";
import classes from "./MeetupDetail.module.css";

export default function MeetupDetails(props) {
  return (
    <section className={classes.detail}>
      <img src={props.meetup.image} alt={props.meetup.title} />

      <h3>{props.meetup.title}</h3>
      <address>{props.meetup.address}</address>
      <p>{props.meetup.description}</p>
    </section>
  );
}
