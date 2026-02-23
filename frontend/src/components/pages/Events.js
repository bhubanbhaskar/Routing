import { useLoaderData } from "react-router-dom";
import EventsList from "../EventsList";

function EventsPage() {
  const events = useLoaderData(); // data returned from loader

  return <EventsList events={events} />;
}

export default EventsPage;
export async function loader(){
    const response = await fetch("http://localhost:8080/events");

    if (!response.ok) {
      throw new Response(
        JSON.stringify({ message: "Could not fetch events." }),
        { status: 500 }
      );
    }

    const resData = await response.json();
    return resData.events;
  }
