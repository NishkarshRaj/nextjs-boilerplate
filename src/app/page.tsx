import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] dark:from-[#181c20] dark:to-[#23272b] flex flex-col items-center justify-center px-8 py-16 sm:px-24 sm:py-24 font-[family-name:var(--font-geist-sans)]">
      <main className="w-full max-w-4xl flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-4">
          <Image
            className="dark:invert"
            src="/statusneo.png"
            alt="StatusNeo Logo"
            width={320}
            height={64}
            priority
          />
          <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white text-center mt-4">
            Accelerate Enterprise Transformation with AI, Data & DevOps
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 text-center max-w-2xl mt-2">
            Empowering CXOs to drive innovation, efficiency, and growth through tailored AIOps, DataOps, and Platform Engineering solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mt-8">
          <a
            className="group rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#23272b] shadow-lg hover:shadow-2xl transition-all flex flex-col items-center justify-center py-8 px-6 text-center hover:bg-[#f5f7fa] dark:hover:bg-[#181c20] focus:outline-none focus:ring-2 focus:ring-blue-500"
            href="https://statusneo.com/ai-ml-dataops/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/aiops.svg"
              alt="AIOps"
              width={40}
              height={40}
              className="mb-3"
            />
            <span className="text-lg font-semibold text-gray-900 dark:text-white mb-1">AIOps Services</span>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Harness AI to optimize IT operations, automate workflows, and enhance decision-making.
            </span>
          </a>
          <a
            className="group rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#23272b] shadow-lg hover:shadow-2xl transition-all flex flex-col items-center justify-center py-8 px-6 text-center hover:bg-[#f5f7fa] dark:hover:bg-[#181c20] focus:outline-none focus:ring-2 focus:ring-blue-500"
            href="https://statusneo.com/platform-engineering/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/platform.svg"
              alt="Platform Engineering"
              width={40}
              height={40}
              className="mb-3"
            />
            <span className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Platform Engineering</span>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Build scalable, secure, and resilient digital platforms for enterprise agility.
            </span>
          </a>
          <a
            className="group rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#23272b] shadow-lg hover:shadow-2xl transition-all flex flex-col items-center justify-center py-8 px-6 text-center hover:bg-[#f5f7fa] dark:hover:bg-[#181c20] focus:outline-none focus:ring-2 focus:ring-blue-500"
            href="https://statusneo.com/contact/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/contact.svg"
              alt="Contact"
              width={40}
              height={40}
              className="mb-3"
            />
            <span className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Connect with Experts</span>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Schedule a strategic consultation with our leadership team.
            </span>
          </a>
        </div>

        <footer className="w-full flex flex-col items-center mt-16">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} StatusNeo. All rights reserved.
          </div>
        </footer>
      </main>
    </div>
  );
}
