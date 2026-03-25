import React from "react";
import { useParams } from "react-router-dom";
import users from "../data/users";

function UserDetail() {
  const { id } = useParams();

  const user = users.find((u) => u.id === parseInt(id));

  if (!user) return <h2>User Not Found</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{user.name}</h2>

      <p><b>Username:</b> {user.username}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>
      <p><b>Website:</b> {user.website}</p>

      <h3>Address</h3>
      <p>
        {user.address.street}, {user.address.city}, {user.address.zipcode}
      </p>

      <h3>Company</h3>
      <p><b>Name:</b> {user.company.name}</p>
      <p><b>Catch Phrase:</b> {user.company.catchPhrase}</p>
    </div>
  );
}

export default UserDetail;