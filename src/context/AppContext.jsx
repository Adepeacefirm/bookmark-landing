import React, { createContext, useState } from "react";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const [selectedFeature, setSelectedFeature] = useState("feature1");
  const value = {
    selectedFeature,
    setSelectedFeature,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
