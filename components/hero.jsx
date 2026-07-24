"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import Image from "next/image";

const Hero = () => {
  return (
    <div>
      <div className="flex flex-col gap-4 items-center text-center">
        <h1 className="text-5xl md:text-8xl pb-8 gradient-title ">
          Manage Your Finances <br /> with intelligence
        </h1>
        <p>
          An AI-powered financial management platform that helps you track,
          analyze, <br/> and optimize your spending with real-time insights.
        </p>
        <div className="flex gap-4">
            <Link href="/dashboard">
                <Button>Get Started</Button>
            </Link>
            <Link href="https://youtu.be/dQw4w9WgXcQ?si=JAMD2DD6etC1ELy2">
                <Button variant="outline">Watch Demo</Button>
            </Link>
        </div>
        <div>
            <Image className="px-6" src = "/banner.jpeg" alt="Banner Image" width={1280} height={720}></Image>
        </div>
      </div>
    </div>
  );
};

export default Hero;
