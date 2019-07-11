import React from "react";
import KeyboardEventHandler from "react-keyboard-event-handler";

import { SearchWizard } from "../../components";
import './style.css'

export default ({ history }) => {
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
};
