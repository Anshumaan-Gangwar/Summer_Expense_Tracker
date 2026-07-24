import Hero from "@/components/hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  featuresData,
  howItWorksData,
  statsData,
  testimonialsData,
} from "@/data/landing";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Hero />
      <section className="py-20 mb-15 bg-blue-50 mt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((ele, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {ele.value}
              </div>
              <div className="text-gray-600"> {ele.label} </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="px-6 mb-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything you need to know to manage your finances
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuresData.map((ele, index) => (
              <Card key={index}>
                <CardContent className="flex flex-col gap-2 pt-4">
                  {ele.icon}
                  <h3 className="text-xl font-semibold">{ele.title}</h3>
                  <p className="text-gray-600">{ele.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="py-6 mb-12 bg-blue-50">
          <h2 className="text-3xl font-bold text-center mb-6 py-6">
            How it works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorksData.map((ele, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex justify-center items-center mx-auto">
                  {ele.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4">{ele.title}</h3>
                <p className="text-gray-600">{ele.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="px-6 mb-12">
          <h2 className="text-3xl font-bold text-center mb-6">
            What our users say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((ele, index) => (
              <Card key={index}>
                <CardContent className="flex flex-col gap-2 py-2">
                  <div className="flex gap-4 items-center mb-4">
                    <Image
                      src={ele.image}
                      alt={ele.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div>
                      <div className="font-semibold">{ele.name}</div>
                      <div className="text-sm text-gray-600">{ele.role}</div>
                    </div>
                  </div>
                  <p className="text-gray-600">{ele.quote}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section>
        <div className="bg-blue-500 py-12 flex flex-col justify-center items-center gap-4">
          <h3 className="text-white font-bold text-4xl">Ready to Take control of your Finance</h3>
          <p className="text-blue-100">
            Join thousands of users who are already managing their finances
            smartly
          </p>
          <Link href="/dashboard">
          <Button className="bg-white text-blue-600 hover:bg-blue-50 animate-bounce">Start Free Trail</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
