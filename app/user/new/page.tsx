"use client";
import React, { useState, ChangeEvent, FormEvent } from "react";

interface User {
  name: string;
  email: string;
  age: number;
}

function CreateUser() {
  const [user, setUser] = useState<User>({ name: "", email: "", age: 0 });
  const [isLoading, setIsLoading] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    console.log("we are here in this block");

    fetch("http://localhost:4000/users", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    })
      .then((res) => {
        return res.json();
      })
      .then((user) => {
        console.log("user", user);
      })
      .catch((err) => {
        console.log(err.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  }

  if (isLoading) <div>Loading....</div>;

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          type="text"
          value={user.name}
          placeholder="Your name"
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="text"
          value={user.email}
          placeholder="Your email"
          onChange={handleChange}
          required
        />
        <input
          name="age"
          type="number"
          value={user.age}
          placeholder="Your age"
          onChange={handleChange}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default CreateUser;
