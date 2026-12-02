import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import tollFreeNumbers from "@/data/toll-free.json";

const brandStyles = {
  LG: { bg: "#A50034", short: "LG" },
  Samsung: { bg: "#1428A0", short: "SAMSUNG" },
  Whirlpool: { bg: "#EEB111", short: "W", text: "#111827" },
  Bosch: { bg: "#EA0016", short: "BOSCH" },
  IFB: { bg: "#0055A5", short: "IFB" },
  Godrej: { bg: "#0072BC", short: "Godrej" },
  Haier: { bg: "#005AAA", short: "Haier" },
  Voltas: { bg: "#004B87", short: "VOLTAS" },
  "Blue Star": { bg: "#0066B3", short: "BS" },
  Panasonic: { bg: "#0F58A8", short: "P" },
  Sony: { bg: "#111827", short: "SONY" },
  Philips: { bg: "#0B5ED7", short: "PHILIPS" },
  Bajaj: { bg: "#00529B", short: "BAJAJ" },
  Crompton: { bg: "#0072CE", short: "C" },
  Havells: { bg: "#E31E24", short: "HAVELLS" },
  "V-Guard": { bg: "#D4AF37", short: "VG", text: "#111827" },
  Daikin: { bg: "#0097E0", short: "DAIKIN" },
  Hitachi: { bg: "#E60027", short: "HITACHI" },
  Onida: { bg: "#004A99", short: "ONIDA" },
  Siemens: { bg: "#009999", short: "SIEMENS" },
  Carrier: { bg: "#0033A0", short: "Carrier" },
  Faber: { bg: "#D71920", short: "FABER" },
  Aquaguard: { bg: "#0077C8", short: "AQ" },
  Kent: { bg: "#0054A6", short: "KENT" },
  Pureit: { bg: "#0072BC", short: "Pureit" },
  Livpure: { bg: "#0095DA", short: "Livpure" },
  Prestige: { bg: "#E31E24", short: "Prestige" },
  Preethi: { bg: "#E11D48", short: "Preethi" },
  Butterfly: { bg: "#DC2626", short: "B" },
  Orient: { bg: "#F97316", short: "orient" },
  Luminous: { bg: "#0284C7", short: "L" },
  Exide: { bg: "#DC2626", short: "EXIDE" },
  Sansui: { bg: "#1D4ED8", short: "SANSUI" },
};

export const metadata = {
  title: "Home Appliance Toll-Free Customer Care Numbers | Star Cool Kochi",
  description:
    "Directory of official home appliance brand customer care and toll-free numbers in India for LG, Samsung, Whirlpool, Bosch, IFB, Daikin, Voltas, and more.",
  alternates: {
    canonical: "https://starcoolkochi.com/toll-free",
  },
  openGraph: {
    title: "Home Appliance Toll-Free Customer Care Numbers | Star Cool Kochi",
    description:
      "Directory of official home appliance brand customer care and toll-free numbers in India.",
    url: "https://starcoolkochi.com/toll-free",
    siteName: "Star Cool Kochi",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Star Cool Kochi",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function TollFreePage() {
  return (
    <>
      <Navbar />

      <main style={{ minHeight: "80vh", paddingBottom: "70px" }}>
        {/* Breadcrumb */}
        <div className="breadcrumb-nav">
          <div className="container">
            <nav aria-label="Breadcrumb" className="breadcrumbs-list">
              <Link href="/">Home</Link>
              <span className="separator">/</span>
              <span className="current">Toll-Free Numbers</span>
            </nav>
          </div>
        </div>

        <div className="container" style={{ maxWidth: "1100px", padding: "60px 24px 30px" }}>
          <div className="section-header" style={{ textAlign: "center", marginBottom: "48px" }}>
            <span className="subtitle font-bold text-teal">Customer Care Directory</span>
            <h1 style={{ fontSize: "2.4rem", fontWeight: "800", color: "#0b192c", margin: "14px 0" }}>
              Home Appliance Brand Toll-Free Numbers
            </h1>
            <p style={{ maxWidth: "720px", margin: "0 auto", color: "#4b5563", fontSize: "1.05rem", lineHeight: "1.7" }}>
              Quick reference directory of customer care and toll-free numbers for major home appliance brands.
            </p>
          </div>

          {/* Brand Toll-Free Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
              gap: "20px",
              marginBottom: "60px",
            }}
          >
            {tollFreeNumbers.map((item) => {
              const telHref = `tel:${item.tollFreeNumber.replace(/[^+\d]/g, "")}`;
              const style = brandStyles[item.brand] || { bg: "#0284c7", short: item.brand.slice(0, 2).toUpperCase() };
              return (
                <div
                  key={item.brand}
                  className="feature-card"
                  style={{
                    padding: "24px",
                    borderRadius: "14px",
                    backgroundColor: "#ffffff",
                    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.04)",
                    border: "1px solid rgba(2, 132, 199, 0.12)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                      aria-hidden="true"
                      style={{
                        minWidth: "48px",
                        height: "48px",
                        padding: "0 8px",
                        borderRadius: "12px",
                        backgroundColor: style.bg,
                        color: style.text || "#ffffff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "800",
                        fontSize: style.short.length > 4 ? "10px" : style.short.length > 2 ? "12px" : "16px",
                        letterSpacing: "0.4px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                      }}
                    >
                      {style.short}
                    </div>
                    <h2 style={{ fontSize: "1.15rem", fontWeight: "700", color: "#0a2540", margin: 0 }}>
                      {item.brand}
                    </h2>
                  </div>
                  <a
                    href={telHref}
                    style={{
                      color: "#0284c7",
                      fontWeight: "700",
                      fontSize: "1.05rem",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <i className="fa-solid fa-phone" style={{ fontSize: "14px" }}></i>
                    {item.tollFreeNumber}
                  </a>
                </div>
              );
            })}
          </div>

          {/* Independent Local Repair CTA */}
          <div
            style={{
              background: "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)",
              borderRadius: "18px",
              padding: "40px",
              color: "#ffffff",
              textAlign: "center",
            }}
          >
            <h2 style={{ fontSize: "1.8rem", fontWeight: "700", marginBottom: "12px" }}>
              Need Fast Local Repair in Kochi?
            </h2>
            <p
              style={{
                maxWidth: "620px",
                margin: "0 auto 24px",
                color: "rgba(255, 255, 255, 0.9)",
                fontSize: "1.05rem",
              }}
            >
              Star Cool is an independent appliance service center in Kochi. Book a doorstep technician visit directly with us.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
              <Link
                href="/complaint-register"
                className="btn btn-primary"
                style={{ backgroundColor: "#ffffff", color: "#0284c7" }}
              >
                Book Service Online
              </Link>
              <a
                href="tel:+918086301409"
                className="btn btn-secondary"
                style={{ borderColor: "#ffffff", color: "#ffffff" }}
              >
                <i className="fa-solid fa-phone"></i> Call Star Cool: +91 80863 01409
              </a>
              <a
                href="https://wa.me/918590225627"
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ backgroundColor: "#25d366", color: "#ffffff" }}
              >
                <i className="fa-brands fa-whatsapp"></i> WhatsApp: +91 85902 25627
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
