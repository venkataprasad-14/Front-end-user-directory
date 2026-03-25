import React, { useState } from "react";
import usersData from "../data/users";
import SearchBar from "../components/SearchBar";
import UserTable from "../components/UserTable";

function Dashboard() {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  // 🔍 Search Logic
  const filteredUsers = usersData.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  // 🔃 Sorting Logic
  const sortedUsers = [...filteredUsers].sort((a, b) =>
    sortOrder === "asc"
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Directory Dashboard</h2>

      <SearchBar search={search} setSearch={setSearch} />

      <button onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}>
        Sort by Name ({sortOrder})
      </button>

      <UserTable users={sortedUsers} />
    </div>
  );
}

export default Dashboard;