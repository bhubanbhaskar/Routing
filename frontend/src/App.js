// Challenge / Exercise

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./components/pages/Home";
import EventsPage, {loader as eventsLoader} from "./components/pages/Events";
import EventDetailPage,  {loader as eventDetailLoader, deleteEventAction} from "./components/pages/EventDetails";
import NewEventPage, {saveEventAction} from "./components/pages/NewEvent";
import EditEventPage from "./components/pages/EditEvent";
import RootLayout from "./components/pages/Root";
import EventsRootLayout from "./components/pages/EventRoot";
import ErrorPage from "./components/pages/Error"



const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },

      {
        path: "events",
        element: <EventsRootLayout />,
        errorElement: <ErrorPage />,
        children: [
          {
            index: true,
            element: <EventsPage />,
            loader: eventsLoader,
          },
          {
            path: ":eventId",
            id: 'event-detail',
            loader: eventDetailLoader, 
            children : [
             {
             index: true,
             element: <EventDetailPage />,
             action: deleteEventAction,
             },
            {path: 'edit', element: <EditEventPage />},
            ]
          },
          

          {
            path: "new",
            element: <NewEventPage />,
            action: saveEventAction
          },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />
}

export default App;
