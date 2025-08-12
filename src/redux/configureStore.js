// src/redux/configureStore.js

import { createStore, combineReducers } from "redux";
import { createForms } from "react-redux-form";

export const ConfigureStore = () => {
  const store = createStore(
    combineReducers({
      ...createForms({
        comment: {}, // form name; you used <LocalForm> with no model prefix
      }),
    })
  );

  return store;
};
