import { useEffect } from "react";
import { supabase } from "./lib/supabaseClient";

function App() {
  useEffect(() => {
    async function test() {
      const { data, error, status, statusText } = await supabase
        .from("products")
        .select("*");

      console.log("STATUS:", status, statusText);
      console.log("DATA:", data);
      console.log("ERROR (raw):", error);
      console.log("ERROR JSON:", JSON.stringify(error));
    }

    test();
  }, []);

  return <div>System 1 Running</div>;
}

export default App;
