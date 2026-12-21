"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import VideoModal from "@/components/ui/VideoModal";

const VIDEOS = [
  { key: "codeToDesign", id: "FY68DuwOf4Q" },
  { key: "designToCode", id: "Lq-vza9_CzI" },
  { key: "hardening", id: "nrecoQAHFMM" },
];
const CHANNEL_URL = "https://www.youtube.com/@Think4EverInc/videos";

// Labels come from the server section, so this leaf ships only the modal logic.
export default function VideoPills({ labels }) {
  const [videoId, setVideoId] = useState("");

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 max-sm:flex-col max-sm:items-stretch sm:mt-9">
      <span className="me-1 text-center text-sm text-[#51607A]">{labels.label}</span>
      {VIDEOS.map(({ key, id }) => (
        <button
          key={key}
          type="button"
          onClick={() => setVideoId(id)}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-[7px] sm:h-[38px] rounded-full border border-[#E3E8F2] bg-white pe-[15px] ps-[13px] text-sm font-bold text-[#0B1B3A] transition-[border-color,box-shadow,color] hover:border-[#B9C9EE] hover:text-[#2563EB] hover:shadow-[0_6px_16px_rgba(11,27,58,.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
        >
          <Play className="h-3.5 w-3.5 fill-current text-[#2563EB]" aria-hidden="true" />
          {labels[key]}
        </button>
      ))}
      <a
        href={CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="ms-1.5 text-center text-sm font-bold text-[#093CAD] hover:underline max-sm:mt-1 max-sm:py-2"
      >
        {labels.more} <span className="inline-block rtl:-scale-x-100" aria-hidden="true">&rarr;</span>
      </a>
      <VideoModal isOpen={Boolean(videoId)} onClose={() => setVideoId("")} videoId={videoId} />
    </div>
  );
}
