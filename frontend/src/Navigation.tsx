import { Route, Switch } from "wouter";
import { HomeScreen } from "@/pages/home/HomeScreen";
import { LobbyHostScreen } from "@/pages/lobby/LobbyHostScreen";
import { LobbyGuestScreen } from "@/pages/lobby/LobbyGuestScreen";

export const Navigation = () => {
  return (
    <Switch>
      <Route path="/">
        <HomeScreen />
      </Route>

      <Route path="/lobby/host/:roomCode">
        {(params) => <LobbyHostScreen roomCode={params?.roomCode} />}
      </Route>

      <Route path="/lobby/guest/:roomCode">
        {(params) => <LobbyGuestScreen roomCode={params?.roomCode} />}
      </Route>
    </Switch>
  );
};
