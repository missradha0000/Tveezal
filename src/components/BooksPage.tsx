import React from "react";
import { BookOpen, Download } from "lucide-react";
import {
  TVEEZAL_EBOOKS,
  EBookItem,
  RoutePath,
} from "../data/tveezalData";
import { TveezalLogo } from "./TveezalLogo";

interface BooksPageProps {
  onNavigate: (route: RoutePath) => void;
  onSelectBookForCheckout: (book: EBookItem) => void;
}

export const BooksPage: React.FC<BooksPageProps> = ({
  onNavigate,
  onSelectBookForCheckout,
}) => {
  return (
    <div className="bg-[#F9F8F5] min-h-screen pb-24">
      {/* Centered Minimalist Header */}
      <section className="pt-16 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h1
            className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#5C3D1E]"
            style={{ textWrap: "balance" }}
          >
            Digital Books
          </h1>
          <p className="text-base text-[#57534E] max-w-xl mx-auto leading-relaxed">
            Practical, concise handbooks on smartphone privacy, Telegram automation, and digital productivity in universal PDF & EPUB formats.
          </p>
        </div>
      </section>

      {/* Clean 2x2 Spacious White Book Cards */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {TVEEZAL_EBOOKS.map((book) => (
            <div
              key={book.id}
              className="bg-white border border-[#EAE5DC] rounded-2xl p-7 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-[#C8963E] transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-[#5C3D1E]">
                    <BookOpen className="w-5 h-5 stroke-[1.75]" />
                    <span className="text-xs font-medium text-[#8C6D46]">
                      {book.editionNumber} · {book.format} · {book.pages}
                    </span>
                  </div>
                  <TveezalLogo size="sm" />
                </div>

                <div>
                  <h2 className="font-display text-2xl font-medium text-[#3D2814] leading-snug">
                    {book.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-[#8C6D46] mt-1">
                    {book.subtitle}
                  </p>
                </div>

                <p className="text-sm text-[#6B6661] leading-relaxed">
                  {book.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-[#F3EFE8] flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-[#8C6D46]">Digital Edition</div>
                  <div className="text-2xl font-bold font-mono text-[#3D2814] tabular-nums">
                    ₹{book.priceInr}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectBookForCheckout(book)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium bg-[#589E5D] text-white rounded-xl hover:bg-[#4B8B50] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Buy / Download (₹{book.priceInr})</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => onNavigate("/support")}
            className="px-8 py-3.5 text-sm font-medium bg-white text-[#5C3D1E] border border-[#E6E1D8] rounded-full hover:bg-[#F5F2EC] transition-colors cursor-pointer"
          >
            Need Help With an E-Book Order?
          </button>
        </div>
      </section>
    </div>
  );
};
