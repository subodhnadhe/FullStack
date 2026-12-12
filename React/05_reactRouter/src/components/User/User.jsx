import React from "react";
import { useParams } from "react-router-dom";
export default function User() {
  const { userId } = useParams();
  return (
    <div>
      <h1 className="text-center text-5xl">User: {userId}</h1>
    </div>
  );
}
