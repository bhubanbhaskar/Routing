import { Form, Link } from 'react-router-dom';
import classes from './EventItem.module.css';

function EventItem({event}) {
  function startDeleteHandler(e) {
    const proceed = window.confirm('Are you sure');
    if(!proceed){
      e.preventDefault();
    }
  }

  return (
<article className={classes.event} >
  <img src={event.image} alt={event.title} />
  <h1>{event.title}</h1>
  <time dateTime={event.date}>{event.date}</time>
  <p>{event.description}</p>
  <menu className={classes.actions}>
<Link to="edit">Edit</Link>
<Form method="delete" onSubmit={startDeleteHandler}>
<button >Delete</button>
</Form>

  </menu>
</article>
  );
}
export default EventItem;