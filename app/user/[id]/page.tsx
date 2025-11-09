"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";

interface User {
  name: string;
  email: string;
  age: number;
}

export default function SingleUser() {
  const params = useParams();
  const id = params?.id as string;
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  console.log("params", params);
  console.log("id", id);

  useEffect(() => {
    if (id) {
      const url = `http://localhost:4000/users/${id}`;
      fetch(url)
        .then((res) => res.json())
        .then((data) => {
          setUser(data?.data || data);
          setIsLoading(false);
        })
        .catch((err) => {
          console.log("err", err);
          setIsLoading(false);
        });
    }
  }, [id]);

  if (isLoading) {
    return <div>Loading....</div>;
  }

  if (!user) {
    return <div>User not found</div>;
  }

  return (
    <div>
      <div>
        <p>name: {user.name}</p>
        <p>email: {user.email}</p>
        <p>age: {user.age}</p>
      </div>
    </div>
  );
}
