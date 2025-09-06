"use client";
import AddUser from "@/components/addUser";
import UserView from "@/components/userView";
import { useState } from "react";
export interface IUsers {
  id?: number;
  first_name: string;
  last_name: string;
  region: string;
  gender: string;
}

export default function Home() {
  const [users, setUsers] = useState<IUsers[]>([]);
  return (
    <div>
      <AddUser setUsers={setUsers} />
      <UserView users={users} setUsers={setUsers} />
    </div>
  );
}
