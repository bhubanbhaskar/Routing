import { useRouteError } from "react-router-dom";
import MainNavigation from "../MainNavigation";

function ErrorPage() {
  const error = useRouteError();

  let title = "An error occurred!";
  let message = "Something went wrong.";

  if (error.status === 500) {
    message = JSON.parse(error.data).message;
  }

  if (error.status === 404) {
    title = "Not Found!";
    message = "Could not find resource.";
  }

  return (
    <>
      <MainNavigation />
      <main style={{ textAlign: "center", marginTop: "3rem" }}>
        <h1>{title}</h1>
        <p>{message}</p>
      </main>
    </>
  );
}

export default ErrorPage;