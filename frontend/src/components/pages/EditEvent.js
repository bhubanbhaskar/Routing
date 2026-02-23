import {  useRouteLoaderData } from 'react-router-dom';
import EventForm from '../EventForm'
function EditEventPage() {
    const event = useRouteLoaderData('event-detail')
return (
   <EventForm  event={event}/>
)
}
export default EditEventPage;