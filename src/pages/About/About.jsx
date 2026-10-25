import HeroImg from "@/assets/images/hero.jpg";

export default function About() {
  return (
    <>
      <section id="about" className="py-16 md:py-32  text-white bg-[#04081A]">
        <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
          <h2 className="relative z-10 max-w-xl text-4xl font-medium lg:text-5xl text-white">
            Developer, Designer, Creator, Innovator
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
            <div className="relative mb-6 sm:mb-0">
              <div className="bg-linear-to-b aspect-76/59 relative rounded-2xl p-px from-zinc-300 to-transparent">
                <img
                  src={HeroImg}
                  className="rounded-[15px] shadow block"
                  alt="Sarth"
                  width={1207}
                  height={929}
                />
              </div>
            </div>

            <div className="relative space-y-4">
              <p className="text-white">
                Hello! I'm Sarth, a Software Engineer specializing in full-stack
                and backend development with Node.js, TypeScript, React Native,
                and MySQL/PostgreSQL/MongoDB.{" "}

                <span className="font-bold text-white">
                  Passionate about building scalable backend services and
                  cross-platform mobile applications.
                </span>
                , I'm dedicated to delivering production-grade solutions.
              </p>
              <p className="text-white">
                My focus is on creating robust, real-time systems — from
                messaging platforms with Socket.IO and Redis to geolocation
                engines, async job pipelines with BullMQ, and secure
                authentication with JWT and OAuth. Currently, I'm expanding into
                full-stack development to build seamless, end-to-end web and
                mobile applications.
              </p>

              <div className="pt-6">
                <blockquote className="border-l-4 border-gray-300 pl-4">
                  <p className="text-white">
                    I'm a lifelong learner and innovator, driven by a desire to
                    build tools and platforms that deliver real value. From
                    geospatial dashboards to real-time watch-party apps, I'm
                    pushing the boundaries of what full-stack engineering can
                    achieve.
                  </p>

                  <div className="mt-6 space-y-3">
                    <cite className="block font-medium text-white">
                      Sarth, Software Engineer
                    </cite>
                    <div className="flex items-center gap-2">
                      <span className="text-white">Full-Stack & Backend</span>
                    </div>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}