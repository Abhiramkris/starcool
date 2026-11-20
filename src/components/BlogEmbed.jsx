"use client";

import React, { useEffect } from "react";
import Script from "next/script";

export function BlogFeed({
  projectId = "17a41d82-d567-4fa8-a9a7-b1397d471e83",
  limit = 9,
}) {
  useEffect(() => {
    // Ensure checkAndRender fires even if MutationObserver needs a tick on route change
    const feed = document.getElementById("certifyied-blog-feed");
    if (feed && !feed.dataset.rendered) {
      const dummy = document.createElement("span");
      dummy.setAttribute("data-cf-ping", "1");
      dummy.style.display = "none";
      document.body.appendChild(dummy);
      setTimeout(() => dummy.remove(), 60);
    }
  }, []);

  return (
    <>
      {/* Certifyied SEO Blog Grid */}
      <div
        id="certifyied-blog-feed"
        data-project-id={projectId}
        data-limit={limit}
      />
      <Script
        src="https://bloggfeature.certifyied.workers.dev/blog-embed.js"
        strategy="afterInteractive"
      />
    </>
  );
}

export function BlogReader({
  projectId = "17a41d82-d567-4fa8-a9a7-b1397d471e83",
}) {
  useEffect(() => {
    const reader = document.getElementById("certifyied-blog-reader");
    if (reader && !reader.dataset.rendered) {
      const dummy = document.createElement("span");
      dummy.setAttribute("data-cf-ping", "1");
      dummy.style.display = "none";
      document.body.appendChild(dummy);
      setTimeout(() => dummy.remove(), 60);
    }
  }, []);

  return (
    <>
      {/* Certifyied SEO Blog Post Reader */}
      <div
        id="certifyied-blog-reader"
        data-project-id={projectId}
      />
      <Script
        src="https://bloggfeature.certifyied.workers.dev/blog-embed.js"
        strategy="afterInteractive"
      />
    </>
  );
}
