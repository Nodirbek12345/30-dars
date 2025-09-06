"use client";
import { FC, memo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { IUsers } from "@/app/page";
interface UserViewProps {
  setUsers: React.Dispatch<React.SetStateAction<IUsers[]>>;
}
const AddUser: FC<UserViewProps> = ({ setUsers }) => {
  const schema = yup
    .object({
      first_name: yup.string().required(),
      last_name: yup.string().required(),
      region: yup.string().required(),
      gender: yup.string().required(),
    })
    .required();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const onSubmit = (data: IUsers) => {
    setUsers((prev) => [...prev, { ...data, id: new Date().getTime() }]);
    reset()
  };
  return (
    <div className="p-10 w-full shadow-2xl">
      <h2 className="text-center text-3xl">Add User</h2>
      <form
        className="m-auto w-[300px] flex flex-col gap-5 p-5 items-center "
        onSubmit={handleSubmit(onSubmit)}
      >
        <div>
          <input
            placeholder="First name"
            className=" p-1 bg-white rounded-xl w-[250px] border-gray-700 border"
            {...register("first_name")}
          />
          <p className="text-red-500">{errors.first_name?.message}</p>
        </div>
        <div>
          <input
            placeholder="Last name"
            className=" p-1 bg-white rounded-xl w-[250px] border-gray-700 border"
            {...register("last_name")}
          />
          <p className="text-red-500">{errors.last_name?.message}</p>
        </div>
        <div>
          <input
            placeholder="Region"
            className=" p-1 bg-white rounded-xl w-[250px] border-gray-700 border"
            {...register("region")}
          />
          <p className="text-red-500">{errors.region?.message}</p>
        </div>
        <div>
          <input
            placeholder="Gender"
            className=" p-1 bg-white rounded-xl w-[250px] border-gray-700 border    "
            {...register("gender")}
          />
          <p className="text-red-500">{errors.gender?.message}</p>
        </div>
        <input type="submit" />
      </form>
    </div>
  );
};

export default memo(AddUser);
