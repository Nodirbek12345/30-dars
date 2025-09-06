import Link from "next/link";
// import { usePathname } from "next/navigation";
import { memo } from "react";
const Header = () => {
  // const pathname = usePathname();
  return <header className="flex p-5 gap-5 shadow-2xl">
    <Link href={"/"}>Home</Link>
    <Link href={"/adduser"}>Add User</Link>
  </header>;
};

export default memo(Header);
