import LoadingBar from "react-top-loading-bar";
import Router from "../routers/Router"
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/Header";

function App() {
  const [LoadingProgress, setLoadingProgress] = useState(0);

  const location = useLocation();
  useEffect(() => {
    // Update the loading bar when the location changes
    setLoadingProgress(0); // Reset the loading progress
    setLoadingProgress(30); // Show initial progress
    // Add any additional logic or API calls here if needed
    setLoadingProgress(100); // Complete the progress

    // Clean up the loading bar on component unmount
    return () => {
      setLoadingProgress(0); // Reset the loading progress
    };
  }, [location]);

  return (
    <>
      <LoadingBar color="#44b2fd" progress={LoadingProgress} onLoaderFinished={() => { setLoadingProgress(0); }} />
      <Header />
      <Router />
    </>
  )
}

export default App
