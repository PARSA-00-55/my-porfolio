import * as React from "react";
import handwave from "@/public/hand-wave.gif";
import Image from "next/image";

export const Hero = () => {
  return (
    <section>
      <div>
        <h2 className="text-balance text-4xl sm:text-5xl title">
          Hi i am parsa.
          <span>
            <Image
              src={handwave}
              alt="handwave"
              height={60}
              width={60}
              unoptimized
            />
          </span>
        </h2>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptates
          illo, porro facere sed sapiente veniam ea modi hic maxime saepe!
        </p>
      </div>
    </section>
  );
};
