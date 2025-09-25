import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-black text-white font-mono min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex">
          <div className="w-16 flex-shrink-0 relative md:block hidden">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gray-600"></div>
          </div>

          <div className="flex-1 p-8 space-y-16 relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-600 md:hidden"></div>
          <div className="relative">
            <div className="absolute -left-20 md:-left-20 -left-2 w-3 h-3 bg-gray-500 rounded-full"></div>
            <div className="text-gray-400 text-sm mb-2">present</div>
            <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden">
              <Image
                src="/profile.png"
                alt="rafael fernández profile photo"
                width={96}
                height={96}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
            <h1 className="text-2xl font-bold mb-2 text-center">rafael fernández<br />@rafafdz</h1>
            <p className="text-gray-300 text-center">software engineer @ platanus • santiago, chile</p>
            <div className="flex justify-center gap-4 mt-2">
              <a href="mailto:me@rafafdz.dev" className="text-gray-300 hover:text-white underline">email</a>
              <a href="https://github.com/rafafdz" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white underline">github</a>
              <a href="https://linkedin.com/in/rafafdzs" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white underline">linkedin</a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-20 md:-left-20 -left-2 w-3 h-3 bg-gray-500 rounded-full"></div>
            <div className="text-gray-400 text-sm mb-4">2025</div>
            <div className="space-y-6">
              <div>
                <p className="font-semibold mb-1">software engineer @ <a href="https://platan.us" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300 underline">platanus</a></p>
                <p className="text-gray-300">mar 2023 - present</p>
                <p className="text-gray-400 text-sm">startup selection software development • acceleration program automation • tech event organization</p>
              </div>
              <div>
                <p className="font-semibold mb-1"><a href="https://www.youtube.com/watch?v=LIhI54nnCBs" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300 underline">ticketing system - ai summit mx 2025</a></p>
                <p className="text-gray-300">may 2025</p>
                <p className="text-gray-400 text-sm">vibe coded the ticketing system that served more than 3000 attendees</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-20 md:-left-20 -left-2 w-3 h-3 bg-gray-500 rounded-full"></div>
            <div className="text-gray-400 text-sm mb-4">2024</div>
            <div>
              <p className="font-semibold mb-1"><a href="https://hack.platan.us/sponsor-deck" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300 underline">platanus hack</a></p>
              <p className="text-gray-300">nov 2024</p>
              <p className="text-gray-400 text-sm">organized the longest hackathon in latam (36 hours) • 120 of the top engineers and hackers in chile</p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-20 md:-left-20 -left-2 w-3 h-3 bg-gray-500 rounded-full"></div>
            <div className="text-gray-400 text-sm mb-4">2023</div>
            <div>
              <p className="font-semibold mb-1"><a href="https://syncventory.cl" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300 underline">syncventory</a></p>
              <p className="text-gray-300">2023</p>
              <p className="text-gray-400 text-sm">saas that connects inventory platforms with last mile delivery • uber / rappi • currently generating 800 usd mrr</p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-20 md:-left-20 -left-2 w-3 h-3 bg-gray-500 rounded-full"></div>
            <div className="text-gray-400 text-sm mb-4">2022</div>
            <div>
              <p className="font-semibold mb-1 flex items-center gap-2">
                <svg className="w-4 h-4 fill-white" viewBox="0 0 20 20">
                  <path d="M3.33 8L10 12l10-6-10-6L0 6h10v2H3.33zM0 8v8l2-2.22V9.2L0 8zm10 12l-5-3v-3l5 3 5-3v3l-5 3z"/>
                </svg>
                graduated from pontificia universidad católica de chile
              </p>
              <p className="text-gray-300">2017-2022</p>
              <p className="text-gray-300">computer science degree</p>
              <p className="text-gray-400 text-sm">gpa 5.8/7 • top 15% of promotion</p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-20 md:-left-20 -left-2 w-3 h-3 bg-gray-500 rounded-full"></div>
            <div className="text-gray-400 text-sm mb-4">2021</div>
            <div className="space-y-6">
              <div>
                <p className="font-semibold mb-1 flex items-center gap-2">
                  <svg className="w-4 h-4 fill-white" viewBox="0 0 20 20">
                    <path d="M3.33 8L10 12l10-6-10-6L0 6h10v2H3.33zM0 8v8l2-2.22V9.2L0 8zm10 12l-5-3v-3l5 3 5-3v3l-5 3z"/>
                  </svg>
                  technische universität münchen
                </p>
                <p className="text-gray-300">bilateral exchange program</p>
                <p className="text-gray-400 text-sm">winter semester 2021-2022</p>
              </div>
              <div>
                <p className="font-semibold mb-1">hackatUM & tum science hackathon</p>
                <p className="text-gray-300">participated in munich, germany</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-20 md:-left-20 -left-2 w-3 h-3 bg-gray-500 rounded-full"></div>
            <div className="text-gray-400 text-sm mb-4">2020</div>
            <div className="space-y-6">
              <div>
                <p className="font-semibold mb-1">suplo - software developer</p>
                <p className="text-gray-300">mar 2020 - jul 2020</p>
                <p className="text-gray-400 text-sm">web scrapers and etl scripts in python & node.js for retail analytics</p>
              </div>
              <div>
                <p className="font-semibold mb-1"><a href="https://github.com/rafafdz/colab-minecraft" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300 underline">google colab deployment automation</a></p>
                <p className="text-gray-300">aug 2020 - jan 2021</p>
                <p className="text-gray-400 text-sm">javascript automation using puppeteer & reverse ssh tunnels</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-20 md:-left-20 -left-2 w-3 h-3 bg-gray-500 rounded-full"></div>
            <div className="text-gray-400 text-sm mb-4">2019</div>
            <div className="space-y-6">
              <div>
                <p className="font-semibold mb-1">sispe ltda - software developer</p>
                <p className="text-gray-300">dec 2018 - jun 2019</p>
                <p className="text-gray-400 text-sm">java desktop software interfacing with rfid for truck weighing</p>
              </div>
              <div>
                <p className="font-semibold mb-1">facebook hackathon</p>
                <p className="text-gray-300">participated in santiago, chile</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-20 md:-left-20 -left-2 w-3 h-3 bg-gray-500 rounded-full"></div>
            <div className="text-gray-400 text-sm mb-4">2018</div>
            <div className="space-y-6">
              <div>
                <p className="font-semibold mb-1">uc course scraper project</p>
                <p className="text-gray-300">jul 2018 - aug 2018</p>
                <p className="text-gray-400 text-sm">python automation with optimization algorithms</p>
              </div>
              <div>
                <p className="font-semibold mb-1">teaching assistant</p>
                <p className="text-gray-300">introduction to programming</p>
                <p className="text-gray-400 text-sm">2018-2 semester</p>
              </div>
            </div>
          </div>


          </div>
        </div>
      </div>
    </div>
  );
}
