import { playFair } from "@/components/fonts";
import { Nugget } from "@/lib/definitons";
import { PinIcon } from "lucide-react";

export default function NuggetCard({ nugget }: { nugget: Nugget }) {
  return (
    <div className={`group relative`}>
      <div className="absolute -top-2 -translate-x-1/3 z-10">
        <PinIcon className="w-6 h-6 text-yellow-400 group-hover:text-yellow-600 transition-colors duration-300" />
      </div>

      <div className="relative h-full p-6 bg-yellow-50 rounded-sm shadow-md hover:shadow-lg transition-all duration-300 border border-yellow-100 hover:border-yellow-200">
        {/* Paper texture overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[repeating-linear-gradient(45deg,#000_0,transparent_1px,transparent_2px)]" />

        <div className="relative h-full flex flex-col">
          <div className="border-yellow-200 pb-2 mb-3">
            <h3
              className={`${playFair.className} font-bold text-base sm:text-lg text-neutral-800 group-hover:text-neutral-900 line-clamp-2`}
            >
              {nugget.title}
            </h3>
          </div>
          <p className="text-neutral-700 text-sm sm:text-base leading-relaxed flex-1 overflow-hidden line-clamp-6">
            {nugget.description}
          </p>
        </div>
      </div>
      <div className="absolute -z-10 inset-y-2 inset-x-1">
        <div className="h-full w-full bg-yellow-100/50 rounded-sm" />
      </div>
    </div>
  );
}
