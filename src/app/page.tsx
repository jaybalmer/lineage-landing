"use client";

import { useEffect, useRef } from "react";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const hero = canvas.parentElement!;
    let W = 0;
    let H = 0;
    let DPR = 1;
    const LINK = 155;
    let nodes: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    let rafId: number;

    function size() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = hero.clientWidth;
      H = hero.clientHeight;
      canvas!.width = W * DPR;
      canvas!.height = H * DPR;
      ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    function init() {
      size();
      nodes = [];
      const n = Math.round(Math.min(48, W / 26));
      for (let i = 0; i < n; i++) {
        nodes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.24,
          vy: (Math.random() - 0.5) * 0.24,
          r: Math.random() * 1.6 + 1,
        });
      }
    }

    function step() {
      ctx!.clearRect(0, 0, W, H);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK) {
            ctx!.strokeStyle = `rgba(120,168,255,${0.16 * (1 - d / LINK)})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        ctx!.fillStyle = "rgba(143,180,255,.85)";
        ctx!.beginPath();
        ctx!.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      rafId = requestAnimationFrame(step);
    }

    init();
    step();
    window.addEventListener("resize", init);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", init);
    };
  }, []);

  return (
    <>
      <header>
        <div className="wrap">
          <div className="brand">
            Lineage <b>/</b> Community Technologies
          </div>
          <nav>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <div className="hero">
        <canvas id="graph" ref={canvasRef} />
        <div className="weave">
          <div className="warp" />
          <svg
            viewBox="0 0 1400 560"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g fill="none" strokeWidth="1.4">
              <path
                d="M-40,130 C360,60 840,210 1440,120"
                stroke="#8FB4FF"
                opacity=".55"
              />
              <path
                d="M-40,225 C380,150 800,320 1440,215"
                stroke="#CF9257"
                opacity=".40"
              />
              <path
                d="M-40,320 C340,265 900,400 1440,315"
                stroke="#8FB4FF"
                opacity=".34"
              />
              <path
                d="M-40,415 C400,360 780,500 1440,420"
                stroke="#CF9257"
                opacity=".26"
              />
            </g>
          </svg>
        </div>
        <div className="wrap">
          <h1>
            Building the <span className="accentword">connective</span> tissue
            of communities
          </h1>
          <p className="lede">
            Lineage Community Technologies is a Canadian studio building
            community-first platforms. We are developing Linestry and new
            concepts that help communities connect and support the people who
            build them.
          </p>
          <p className="sub">
            Communities are held together by shared history, but it is scattered
            across memories, feeds, inboxes, and archives, easy to lose and hard
            to find. We want to bring it together, make it navigable, and turn it
            into ways for members to find each other and support one another.
          </p>
        </div>
      </div>

      <div id="work" />

      <div className="banner">
        <svg
          className="lines"
          viewBox="0 0 1400 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g fill="none" stroke="#ffffff" strokeWidth="1.2">
            <path
              d="M-20,90 C380,30 900,160 1420,70"
              opacity=".5"
            />
            <path
              d="M-20,180 C420,120 820,250 1420,170"
              opacity=".35"
            />
            <path
              d="M-20,260 C360,210 940,320 1420,250"
              opacity=".25"
            />
          </g>
        </svg>
        <div className="inner">
          <span className="status">In development and testing</span>
          <div className="lockup">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="lmark"
              src="/linestry-mark-mono-white.svg"
              alt="Linestry mark"
            />
            <span className="lwordmark">Linestry</span>
          </div>
          <p>
            A living, community-authored history. Members map their journey
            through a community, and those timelines weave into a shared record
            that reveals how lives intersect across places, events, people, and
            gear. Starting with the snowboarding community.
          </p>
          <a
            className="visit"
            href="https://linestry.com"
            target="_blank"
            rel="noopener"
          >
            Visit linestry.com
          </a>
        </div>
      </div>

      <section className="concepts">
        <div className="wrap">
          <span className="status">In development</span>
          <h3>New concepts</h3>
          <p>
            New concepts that extend the same idea: helping communities keep
            their culture alive and giving the people who create it new ways to
            be recognized and sustained. More to share soon.
          </p>
        </div>
      </section>

      <section id="about">
        <div className="wrap">
          <h2 className="big">
            A small studio, built for the long work of community.
          </h2>
          <p className="muted stmt">
            AI-enabled development lets us move dramatically faster and with far
            less capital than work like this once required. And where algorithmic
            feeds and AI-generated content are eroding human connection, we are
            using the same technology for the opposite purpose: to build
            human-centred spaces where real communities connect and support one
            another.
          </p>
          <p className="muted stmt">
            Lineage Community Technologies Inc. is a Canadian company in British
            Columbia, founded by Jay Balmer, a veteran game director and producer
            (EA Skate, Microsoft, two decades of interactive entertainment) and a
            long-time organizer of Canadian action-sports community.
          </p>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <h2>Get in touch.</h2>
          <p className="muted stmt">
            For partnership, press, or investment enquiries.
          </p>
          <a className="cta" href="mailto:jay@lineage.community">
            jay@lineage.community
          </a>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div>&copy; 2026 Lineage Community Technologies Inc.</div>
          <div>
            <a href="mailto:jay@lineage.community">jay@lineage.community</a>
          </div>
        </div>
      </footer>
    </>
  );
}
