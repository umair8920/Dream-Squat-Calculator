import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace("/calculator.html");
  }, []);
  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a" }} />
  );
}
