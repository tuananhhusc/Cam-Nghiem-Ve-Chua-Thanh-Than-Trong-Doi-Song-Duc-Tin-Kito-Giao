import React from "react";
import { MobileNav } from "../components/Layout/MobileNav";
import { Sidebar } from "../components/Layout/Sidebar";
import { CitationEnhancer } from "../components/Shared/CitationEnhancer";
import { Reveal } from "../components/Shared/Reveal";
import { ScrollToTop } from "../components/Shared/ScrollToTop";

import { Introduction } from "../components/Sections/Introduction";
import { Part1Foundation } from "../components/Sections/Part1Foundation";
import { Part2Grace } from "../components/Sections/Part2Grace";
import { Part3SevenGifts } from "../components/Sections/Part3SevenGifts";
import { Part4Fruits } from "../components/Sections/Part4Fruits";
import { Part5Prayer } from "../components/Sections/Part5Prayer";
import { Part6Mystery } from "../components/Sections/Part6Mystery";
import { Part7Testimonies } from "../components/Sections/Part7Testimonies";
import { Part8DataContext } from "../components/Sections/Part8DataContext";
import { Conclusion } from "../components/Sections/Conclusion";
import { References } from "../components/Sections/References";

export default function Page() {
 return (
 <main id="main-content" tabIndex={-1}>
 <CitationEnhancer />
 <MobileNav />

 <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
 <div className="grid grid-cols-1 gap-8 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[24rem_minmax(0,1fr)] xl:gap-12">
 <div className="pt-6 lg:pt-8">
 <Sidebar />
 </div>

 <div className="pb-16 lg:pr-2 xl:pr-4">
 <Reveal>
 <Introduction />
 </Reveal>

 <div className="my-6 h-px w-full bg-slate-200/80" />
 <Reveal>
 <Part1Foundation />
 </Reveal>

 <div className="my-6 h-px w-full bg-slate-200/80" />
 <Reveal>
 <Part2Grace />
 </Reveal>

 <div className="my-6 h-px w-full bg-slate-200/80" />
 <Reveal>
 <Part3SevenGifts />
 </Reveal>

 <div className="my-6 h-px w-full bg-slate-200/80" />
 <Reveal>
 <Part4Fruits />
 </Reveal>

 <div className="my-6 h-px w-full bg-slate-200/80" />
 <Reveal>
 <Part5Prayer />
 </Reveal>

 <div className="my-6 h-px w-full bg-slate-200/80" />
 <Reveal>
 <Part6Mystery />
 </Reveal>

 <div className="my-6 h-px w-full bg-slate-200/80" />
 <Reveal>
 <Part7Testimonies />
 </Reveal>

 <div className="my-6 h-px w-full bg-slate-200/80" />
 <Reveal>
 <Part8DataContext />
 </Reveal>

 <div className="my-6 h-px w-full bg-slate-200/80" />
 <Reveal>
 <Conclusion />
 </Reveal>

 <div className="my-6 h-px w-full bg-slate-200/80" />
 <Reveal>
 <References />
 </Reveal>
 </div>
 </div>
 </div>

 <ScrollToTop />
 </main>
 );
}

