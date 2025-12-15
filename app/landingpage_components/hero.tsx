"use client";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function Hero() {
  return (
    <div className="flex flex-col overflow-hidden">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-black dark:text-white">
              All your packs <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                In <span className="text-primary">One</span> Place
              </span>
            </h1>
          </>
        }
      >
        <img
          src={`/homepage/pack.png`}
          alt="hero"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
