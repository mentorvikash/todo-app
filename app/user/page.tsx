"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface User {
  _id: string;
  name: string;
  email: string;
  age: number;
}

function AllUsers() {
  const [users, setusers] = useState<User[]>([]);

  useEffect(() => {
    fetch("http://localhost:4000/users")
      .then((res) => {
        return res.json();
      })
      .then((users) => {
        setusers(users?.data);
      })
      .catch((err) => {
        console.log("err", err);
      });
  }, []);

  return (
    <div>
      <h2>All Users</h2>
      {users.map((user) => (
        <div key={user._id}>
          <Link
            href={`/user/${user._id}`}
            style={{
              color: "blue",
              textDecoration: "underline",
              cursor: "pointer",
            }}
          >
            {user.email}
          </Link>
        </div>
      ))}
    </div>
  );
}

export default AllUsers;
