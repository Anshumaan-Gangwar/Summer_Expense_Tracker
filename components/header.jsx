import React from "react";

import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";
import { LayoutDashboard, PenBox } from "lucide-react";
import { checkUser } from "@/lib/checkUser";

const Header = async () => {
  await checkUser();
  return (
    <header className="flex justify-between items-center border-b mb-10 sticky top-0 bg-white/70 backdrop-blur-md">
      <Link href="/">
        <Image src={"/logorem.png"} alt="welth logo" width={120} height={20} />
      </Link>


      <div className="flex justify-end items-center p-4 gap-4">
        <Show when="signed-out">
          <SignInButton />
          <SignUpButton>
            <button className="bg-purple-700 text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
              Sign Up
            </button>
          </SignUpButton>
        </Show>
        <Show when="signed-in">
          <Link href='/dashboard'>
            <Button variant="outline"><LayoutDashboard/> Dashboard</Button>
          </Link>

          <Link href='/transaction/create'>
            <Button variant="outline"><PenBox/>Add</Button>
          </Link>

          <UserButton />
        </Show>
      </div>
    </header>
  );
};

export default Header;
