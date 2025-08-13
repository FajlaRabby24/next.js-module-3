"use client";

import { useRouter } from "next/navigation";

const LogOutPage = () => {
  const router = useRouter();

  const handleLogOut = () => {
    console.log("logout");
    router.push("/");
  };
  return (
    <div>
      <button onClick={handleLogOut} className="btn btn-error">
        Log out
      </button>
    </div>
  );
};

export default LogOutPage;
