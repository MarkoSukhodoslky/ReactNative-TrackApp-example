import React, { createContext, ReactNode, useReducer } from 'react';

interface ProviderType {
  children: ReactNode;
}

export default (reducer: any, actions: any, defaultValue: any) => {
  const Context = createContext<any>(null);

  const Provider = ({ children }: ProviderType) => {
    const [state, dispatch] = useReducer(reducer, defaultValue);

    const boundActions: any = {};
    for (let key in actions) {
      boundActions[key] = actions[key](dispatch);
    }
    //
    return (
      <Context.Provider value={{ state, ...boundActions }}>
        {children}
      </Context.Provider>
    );
  };

  return { Context, Provider };
};
