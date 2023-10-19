import { Tai_Heritage_Pro } from "next/font/google"

const taiHeritage = Tai_Heritage_Pro({ weight: '700', subsets: ['latin'] })

export default function Home() {
  return (
    <div className="space-y-8 dark:bg-neutral-900 pb-8">
      <div className="text-6xl pt-16 px-8 text-center space-y-4">
        <div className="font-semibold">Supercharge Your Org With</div>
        <div className="font-extrabold text-cyan-500">GreekFlow</div>
      </div>
      <div className="px-16">
        <div className="w-full max-w-screen-lg mx-auto aspect-video dark:bg-neutral-950 rounded-md p-2 shadow-xl shadow-black dark:shadow-neutral-700">
          Hello
        </div>
      </div>
      <div className="py-8">
        <div className="font-bold text-4xl text-center">
          Trusted Around the Country
        </div>
        <div className={`mx-auto max-w-screen-lg grid grid-cols-3 gap-8 py-8 ${taiHeritage.className}`}>
          <div className="font-extrabold text-6xl text-center dark:bg-black rounded-md p-8">AXP</div>
          <div className="font-extrabold text-6xl text-center dark:bg-black rounded-md p-8">ΣΑΕ</div>
          <div className="font-extrabold text-6xl text-center dark:bg-black rounded-md p-8">FIJI</div>
        </div>
      </div>
    </div>
  )
}
