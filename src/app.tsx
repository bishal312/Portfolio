import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";
import Nav from "~/components/Nav";
import "./app.css";
import MusicPlayer from "./components/musicPlayer";

export default function App() {
  return (
    <Router
      root={props => (
        <>
          <Nav />
          {/* <MusicPlayer /> */}
          <Suspense>{props.children}</Suspense>
        </>
      )}
    >
      <FileRoutes />
    </Router>
  );
}
