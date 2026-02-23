import {  redirect, useRouteLoaderData } from "react-router-dom";
import EventItem from "../EventItem";

function EventDetailPage() {
   const event = useRouteLoaderData('event-detail')
return (
   
   <EventItem event={event} />
)
}
export default EventDetailPage;

export async function loader({ params }) {
  const eventId = params.eventId;

  const response = await fetch(
    `http://localhost:8080/events/${eventId}`
  );

  if (!response.ok) {
    throw new Response("Could not fetch event details.", {
      status: 500,
    });
  }

  const resData = await response.json();

  return resData.event; 
}

export async function deleteEventAction({params}){
  const eventId = params.eventId;
  const response = await fetch(
   `http://localhost:8080/events/${eventId}`, 
    {
      method: 'DELETE',
    });
    if(!response.ok) {
      throw new Response(
        JSON.stringify({message: "Could not delete event"}),
        {status: 500}
      )
    }
    return redirect("/events");
}