import React from "react";
import KeyboardEventHandler from "react-keyboard-event-handler";
import SearchIcon from "@material-ui/icons/Search";
import { SearchWizard } from "../../components";

export default {
    title: "Discover",
    path: "/discover",
    exact: false,
    Icon: SearchIcon,
    Component:  ({ history }) => {
      return (
        <section>
            <KeyboardEventHandler
                handleKeys={["esc"]}
                onKeyEvent={key => history.push("/")}
              />
                <SearchWizard
                  history={history}
                  translations={{ placeholder: "Type a job occupation..." }}
                />
        </section>
      );
    },
    isNav: false
};
