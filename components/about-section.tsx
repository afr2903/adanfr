import Image from "next/image"

export default function AboutSection() {
  return (
    <section className="section bg-white text-black" id="about">
      <div className="container max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-heading">About Me</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="relative w-64 h-64 rounded-lg overflow-hidden">
              <Image src="/images/headshot.jpg" alt="Adán Flores" fill className="object-cover" />
            </div>
          </div>

          <div className="md:w-2/3">
            <h3 className="text-3xl font-bold mb-6">
              I'm <span className="text-primary">Adán Flores Ramírez</span>, a Roboticist
            </h3>

            <div className="space-y-4 text-gray-700">
              <p>
                The summer after fifth grade, I built my first sumo robot at robotics camp.
                Since then, I’ve worked on robots that play soccer, help around the house, and lately, tackle
                general-purpose tasks with nearly a 7-minute physical task horizon.
              </p>
              <p>
                At{" "}
                <a
                  className="text-primary hover:underline"
                  href="https://www.pi.website/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Physical Intelligence (π)
                </a>
                , I work on robot reliability, studying how hardware and software affect the performance of learned
                policies. Most recently, I contributed to{" "}
                <a
                  className="text-primary hover:underline"
                  href="https://www.pi.website/blog/pi1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  π₁
                </a>{" "}
                and presented the wire harness demonstration in the{" "}
                <a
                  className="text-primary hover:underline"
                  href="https://www.youtube.com/watch?v=4-RioE5w_tM"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  launch film
                </a>
                .
              </p>
              <p>
                I’m especially interested in what it would take to make robots useful in places where
                there’s plenty of work and too few people to do it, including back home in México.
              </p>
            </div>

            <div className="mt-8">
            <h4 className="text-xl font-semibold mb-3">Interests:</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Robot Learning</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Mechatronics</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                  Robot Reliability
                </span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Service Robotics</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
