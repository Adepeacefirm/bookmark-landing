import React, { useContext } from "react";
import SimpleBookmarking from "./SimpleBookmarking";
import SpeedySearching from "./SpeedySearching";
import EasySharing from "./EasySharing";
import { AppContext } from "../context/AppContext";

const SelectedFeature = () => {
  const { selectedFeature } = useContext(AppContext);
  return (
    <div>
      {selectedFeature === "feature1" && <SimpleBookmarking />}
      {selectedFeature === "feature2" && <SpeedySearching />}
      {selectedFeature === "feature3" && <EasySharing />}
    </div>
  );
};

export default SelectedFeature;
