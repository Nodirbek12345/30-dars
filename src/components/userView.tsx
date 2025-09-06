"use client";
import { IUsers } from "@/app/page";
import { memo, type FC } from "react";

interface UserViewProps {
  users: IUsers[];
  setUsers: React.Dispatch<React.SetStateAction<IUsers[]>>;
}

const UserView: FC<UserViewProps> = ({ users, setUsers }) => {
  console.log(users);
  const handleDelete = (id: number | undefined) => {
    setUsers((prev) => prev.filter((item) => item.id !== id));
  };
  const handleUpdate = () => {};

  return (
    <div className="p-10">
      <h2 className="text-center text-4xl font-medium">User View</h2>
      <div className="grid grid-cols-4 gap-5">
        {users.map((item: IUsers) => (
          <div key={item.id} className="rounded-xl shadow-2xl p-5">
            <h2>First name : {item.first_name}</h2>
            <h2>Last name : {item.last_name}</h2>
            <h2>Region : {item.region}</h2>
            <h2>Gender : {item.gender}</h2>
            <div>
              <button
                onClick={() => handleDelete(item.id)}
                className="px-2 py-1 bg-red-500 mr-2  rounded"
              >
                delete
              </button>
              <button
                onClick={() => handleUpdate()}
                className="px-2 py-1 bg-yellow-400 rounded"
              >
                update
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(UserView);
