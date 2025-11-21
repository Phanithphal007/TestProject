import React, { createContext, useState } from "react";
export const Datacontext = createContext();

const Dataprovider = ({ children }) => {
  const [number, setNumber] = useState(15);
  const [username, setUsername] = useState("Phanith");
  return (
    <div>
      <Datacontext.Provider value={{ number, username }}>
        {children}
      </Datacontext.Provider>
    </div>
  );
};

export default Dataprovider;
