
import Link from "next/link";
import { Button } from "@heroui/react";

export default function HeroSection() {
    // Bangladesh Date
    const today = new Intl.DateTimeFormat("bn-BD", {
        timeZone: "Asia/Dhaka",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date());

    return (
        // Hero Section Background
        <section className="w-full bg-[#F0F5F0] px-4 py-5 sm:py-8">

            {/* Hero Card */}
            <div className="mx-auto flex w-full max-w-212.5 flex-col items-center justify-between gap-6 rounded-2xl border border-[#E2EAE2] bg-[#FAFCFA] px-5 py-7 shadow-sm sm:px-8 md:min-h-[210px] md:flex-row md:gap-8 md:px-10">

                {/* Left Content */}
                <div className="flex w-full flex-col items-start">

                    {/* Current Date */}
                    <span className="mb-3 rounded-full bg-[#E8F5EC] px-3 py-1 text-xs font-medium text-[#008C45]">
                        {today}
                    </span>

                    {/* Main Heading */}
                    <h1 className="text-2xl font-bold leading-tight text-[#202820] sm:text-3xl">
                        আজকের বাজারের দাম এক নজরে
                    </h1>

                    {/* Description */}
                    <p className="mt-4 max-w-[520px] text-sm leading-6 text-[#737B73]">
                        চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম —
                        বাজারের সর্বশেষ ও বিস্তারিত তথ্য, সবকিছু এক জায়গায়।
                    </p>

                    {/* View All Products Button */}

                    <Link href="/products">
                        <Button
                            className="mt-5 bg-[#008C45] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#00763A]"
                        >
                            সব পণ্য দেখুন
                        </Button>
                    </Link>

                </div>

                {/* Right Illustration */}
                <div className="flex w-full shrink-0 items-center justify-center md:w-[230px]">

                    <svg
                        viewBox="0 0 240 180"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-auto w-[190px] sm:w-[220px]"
                        fill="none"
                        aria-label="তাজা ফলের ঝুড়ি"
                        role="img"
                    >
                        {/* Ground Shadow */}
                        <ellipse
                            cx="120"
                            cy="161"
                            rx="91"
                            ry="11"
                            fill="#DDE5DD"
                        />

                        {/* Fruit Leaves */}
                        <path
                            d="M91 55 C76 35 82 20 99 15"
                            stroke="#218A48"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                        <path
                            d="M151 46 C151 23 164 12 177 18"
                            stroke="#218A48"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                        <path
                            d="M151 45 C145 25 137 19 128 18"
                            stroke="#218A48"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />

                        {/* Red Apple */}
                        <path
                            d="M76 78 C62 58 73 39 91 39 C101 31 119 41 122 58 C130 80 110 102 91 103 C75 101 65 91 76 78Z"
                            fill="#E94445"
                        />
                        <path
                            d="M91 43 C91 34 96 28 102 26"
                            stroke="#258C48"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                        <path
                            d="M101 31 C114 23 122 31 119 38"
                            fill="#27B65A"
                        />

                        {/* Green Apple */}
                        <path
                            d="M132 68 C125 42 140 27 158 32 C178 25 193 45 186 67 C184 91 166 102 150 97 C137 94 130 81 132 68Z"
                            fill="#22BE62"
                        />
                        <path
                            d="M158 34 C159 26 157 19 152 14"
                            stroke="#218A48"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />

                        {/* Orange Fruit */}
                        <circle cx="116" cy="91" r="16" fill="#F58220" />

                        {/* Purple Fruit */}
                        <circle cx="75" cy="99" r="15" fill="#A34EEA" />

                        {/* Yellow Fruit */}
                        <circle cx="190" cy="94" r="14" fill="#F5A900" />
                        <path
                            d="M188 80 C192 72 198 68 204 70"
                            stroke="#238C48"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />

                        {/* Basket Top Rim */}
                        <path
                            d="M58 113 L203 113 L194 128 L67 128 Z"
                            fill="#A94F13"
                        />
                        <path
                            d="M58 113 L203 113"
                            stroke="#74370E"
                            strokeWidth="5"
                            strokeLinecap="round"
                        />

                        {/* Basket Body */}
                        <path
                            d="M67 126 L194 126 L180 159 Q178 166 170 166 H91 Q83 166 81 159 Z"
                            fill="#B9651D"
                        />

                        {/* Basket Texture */}
                        <path
                            d="M91 128 L99 161 M119 128 L122 164 M150 128 L146 164 M177 128 L169 161"
                            stroke="#85400F"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />

                        {/* Basket Bottom */}
                        <path
                            d="M85 164 Q136 171 183 164"
                            stroke="#85400F"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />
                    </svg>

                </div>
            </div>
        </section>
    );
}
