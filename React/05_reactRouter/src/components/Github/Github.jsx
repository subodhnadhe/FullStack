import React, { useState } from "react";
import { useEffect } from "react";

export default function Github() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("https://api.github.com/users/subodhnadhe").then((response) =>
      response.json().then((data) => {
        console.log(data);
        setData(data);
      }),
    );
  }, []);
  return (
    <div className="text-center text-5xl text-green-700 p-4">
      Github Followers :{data.followers}
      <img src={data.avatar_url} alt="Github Profile photo" width={300} />
    </div>
  );
}
