"use client"

import Link from "next/link"
import Image from "next/image"

export default function ComingSoon() {
  const techTags = [
    "Python",
    "Flutter",
    "React",
    "Node.js",
    "Cloud",
    "DevOps",
    "Laravel",
    "Blockchain",
    "Security",
    "Design",
  ]

  return (
    <main className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[10%] left-[10%] w-96 h-96 rounded-full opacity-5 bg-gradient-to-b from-cyan-400 to-transparent"
          style={{ animation: "float 20s ease-in-out infinite" }}
        ></div>
        <div
          className="absolute bottom-[10%] right-[10%] w-full h-full rounded-full opacity-5 bg-gradient-to-b from-cyan-500 to-transparent"
          style={{ animation: "float 25s ease-in-out infinite reverse" }}
        ></div>
      </div>

      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover z-10">
        <source
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TEKNOLOGIA-FVSnKrF5ic8VqRqnnzhXRZ5EVm3DcQ.mp4"
          type="video/mp4"
        />
      </video>

      {/* Frosted glass overlay */}
      <div className="absolute inset-0 bg-white/92 backdrop-blur-lg z-20"></div>

      <div className="relative z-30 text-center max-w-2xl px-6 md:px-10 py-10 animate-fade-in-up font-orbitron">
        <div className="flex items-center justify-center mb-8 h-20 md:h-24">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TEKNOLOGIA_no_bg_cropped-N7ZTF8w0UGLfsd01obL5NSZnxqAEM7.png"
            alt="Teknologia Studio"
            width={400}
            height={100}
            className="max-h-full w-auto object-contain"
          />
        </div>

        <p className="text-base md:text-xl font-orbitron font-normal text-gray-600 mb-12 md:mb-16 tracking-wider leading-relaxed">
          We're building something extraordinary
        </p>

        {/* Contact Section */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 justify-center mb-12 md:mb-20">
          {/* Email */}
          <div className="text-center">
            <div className="text-xs font-orbitron font-bold uppercase tracking-widest text-cyan-500 mb-3">Email</div>
            <div className="flex flex-col md:flex-row gap-2 md:gap-0 items-center justify-center">
              <Link
                href="mailto:info@teknologia.studio"
                className="font-orbitron text-black font-bold text-base md:text-lg hover:text-cyan-500 transition-colors relative inline-block group"
              >
                info@teknologia.studio
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </div>
          </div>

          {/* Phone */}
          <div className="text-center">
            <div className="text-xs font-orbitron font-bold uppercase tracking-widest text-cyan-500 mb-3">Phone</div>
            <div className="flex flex-col md:flex-row gap-2 md:gap-0 items-center justify-center">
              <Link
                href="tel:+358404776899"
                className="font-orbitron text-black font-bold text-base md:text-lg hover:text-cyan-500 transition-colors relative inline-block group"
              >
                +358 404 776 899
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Tech tags footer */}
      <div className="fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-wrap gap-3 md:gap-4 justify-center max-w-4xl px-4">
        {techTags.map((tag) => (
          <div
            key={tag}
            className="font-orbitron px-4 py-2 md:px-5 md:py-2.5 border-2 border-cyan-500 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider text-black bg-white/80 hover:bg-cyan-500 hover:text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/30 cursor-default"
          >
            {tag}
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(30px, 30px);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out;
        }
      `}</style>
    </main>
  )
}
