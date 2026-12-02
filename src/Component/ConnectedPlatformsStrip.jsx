import React from "react";

const CONNECTED_PLATFORMS = [
  { name: "GitHub", url: "https://github.com/vishalmall8419", label: "Open Source Profile" },
  { name: "Crunchbase", url: "https://www.crunchbase.com/organization/stiknex", label: "Company Profile" },
  { name: "Indie Hackers", url: "https://www.indiehackers.com/stiknex", label: "Maker Product" },
  { name: "Peerlist", url: "https://peerlist.io/stiknex", label: "Verified Profile" },
  { name: "Hashnode", url: "https://hashnode.com/@stiknex", label: "Tech Blog" },
  { name: "GitHub Pages", url: "https://vishalmall8419.github.io/stiknex-showcase/", label: "Showcase" },
  { name: "Carrd", url: "https://stiknex.carrd.co", label: "Microsite" },
  { name: "Blogger", url: "https://thevishal12.blogspot.com/2026/12/stiknex-instant-browser-workspace-for.html", label: "Article" },
  { name: "WordPress", url: "https://stiknex5.wordpress.com/2026/12/02/meet-stiknex-free-browser-sticky-notes-whiteboard-and-everyday-tools/", label: "Post" },
  { name: "Linktree", url: "https://linktr.ee/stiknex", label: "Links Hub" },
  { name: "own.page", url: "https://own.page/stiknex", label: "Bio Card" },
  { name: "Kasbu", url: "https://kasbu.bio/stiknex", label: "Creator Page" },
  { name: "Tumblr", url: "https://www.tumblr.com/mrvishalmall/834850843664777216/stiknex-free-online-sticky-notes-notepad-200", label: "Showcase" },
  { name: "Flipboard", url: "https://flipboard.com/@mrvishalmall/productivity-browser-tools-4bghhqvoy", label: "Magazine" },
  { name: "Pinterest", url: "https://in.pinterest.com/pin/906560600047584463/", label: "Visual Pin" },
  { name: "Pearltrees", url: "https://www.pearltrees.com/stiknexapp", label: "Collection" },
];

/**
 * Infinite-scrolling "Verified & Connected Across" strip placed above the footer.
 * Reinforces brand entity corroboration (sameAs / rel="me") for SEO, AIO, and GEO.
 */
const ConnectedPlatformsStrip = ({ darkMode = false }) => {
  const pillBase = darkMode
    ? "bg-slate-900/80 border-slate-800 text-slate-200 hover:border-teal-500/60 hover:text-teal-300"
    : "bg-white border-[#EADFD5] text-[#0F3944] hover:border-[#134E5E]/50 hover:text-[#134E5E]";

  const subText = darkMode ? "text-slate-400" : "text-slate-500";

  const renderTrack = (isClone = false) => (
    <ul
      className="flex items-center gap-3 pr-3 list-none m-0 p-0"
      aria-hidden={isClone ? "true" : undefined}
    >
      {CONNECTED_PLATFORMS.map((item) => (
        <li key={`${isClone ? "clone-" : ""}${item.name}`} className="shrink-0">
          <a
            href={item.url}
            target="_blank"
            rel="me noopener noreferrer"
            tabIndex={isClone ? -1 : undefined}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold transition-colors shadow-xs ${pillBase}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
            <span>{item.name}</span>
            <span className={`text-[11px] font-normal ${subText}`}>· {item.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Connected and Featured Platforms"
      className={`border-t py-8 transition-colors overflow-hidden ${
        darkMode ? "bg-slate-950/90 border-slate-800/80" : "bg-[#FAF6F1]/70 border-[#EADFD5]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 mb-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p
            className={`text-[11px] font-extrabold uppercase tracking-widest ${
              darkMode ? "text-teal-400" : "text-[#134E5E]"
            }`}
          >
            Verified &amp; Connected Across the Web
          </p>
          <p className={`text-xs mt-0.5 ${subText}`}>
            Official Stiknex profiles, developer showcases, and community listings
          </p>
        </div>

        <a
          href="https://startupbase.io/products/stiknex?utm_source=startupbase&utm_medium=badge&utm_campaign=launch-badge-light"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 hover:opacity-90 transition-opacity"
        >
          <img
            src="https://statics.startupbase.io/site/badges/launched-on-sb.svg"
            alt="Launched on StartupBase"
            height="55"
            loading="lazy"
            decoding="async"
            style={{ height: "55px", width: "auto" }}
          />
        </a>
      </div>

      <div className="stiknex-marquee-wrap relative w-full overflow-hidden">
        <div className="stiknex-marquee-track">
          {renderTrack(false)}
          {renderTrack(true)}
        </div>
      </div>
    </section>
  );
};

export default ConnectedPlatformsStrip;
