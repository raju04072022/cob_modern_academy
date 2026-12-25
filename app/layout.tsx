
import type { Metadata } from "next";
import "./globals.css";
import { instituteInfo } from "@/constant";
import { Poppins } from 'next/font/google'
import Providers from "./(dashboard)/Provider";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
   metadataBase: new URL("https://www.annoormodelmission.com/"),
  title: `${instituteInfo.name} | Educational Institute in ${instituteInfo.location}`,
  description: `${instituteInfo?.name} is one of the top educational institutes in ${instituteInfo.location}, known for its commitment to quality education, discipline, and student growth.`,

 keywords: [
  `${instituteInfo.name}`,
  `${instituteInfo.name} Satmile`,
  `${instituteInfo.name} Cooch Behar`,
  "Educational Institute in Satmile",
  "Mission School in Cooch Behar"
],
  openGraph: {
    title: `${instituteInfo.name} | Mission in ${instituteInfo.location}`,
    description: `${instituteInfo.name} is one of the top institute in ${instituteInfo.location}, West Bengal.`,
     url: `https://www.annoormodelmission.com/`,
    type: "website",
    images: [
      {
        url: instituteInfo?.logo, // now allowed (absolute required if no metadataBase)
        width: 1200,
        height: 630,
        alt: `${instituteInfo.name} banner`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${instituteInfo.name} | Mission in ${instituteInfo.location}`,
    description: `${instituteInfo.name} is one of the top Mission in ${instituteInfo.location}.`,
    images: [instituteInfo?.logo],
  },

  alternates: {
    canonical: `/`,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  return (
     <html lang="en">
      <body
        className={`${poppins.variable}`}
      >
       <Providers>
         {children}
         </Providers>
        
      </body>
    </html>
  );
}
