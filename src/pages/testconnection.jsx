import { useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function TestConnection() {
  useEffect(() => {
    async function test() {
      const { data, error } = await supabase
        .from("merchants")
        .select("*");

      console.log("DATA:", data);
      console.log("ERROR:", error);
    }

    test();
  }, []);

  return <h1>Testing Supabase...</h1>;
}