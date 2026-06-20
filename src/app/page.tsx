import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Premium Solar Installation & Energy Solutions",
  description: "SunVault Solar Solutions — custom solar panel installation for homes and businesses. Save up to 70% on energy bills.",
};

export default function HomePage() {
  return <HomeClient />;
}
