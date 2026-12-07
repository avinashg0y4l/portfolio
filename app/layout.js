import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata = {
  title: "Avinash Goyal | ECE Lab, Embedded Systems & Robotics",

  description:
    "Avinash Goyal is a Technical Assistant in the ECE Laboratory at IIIT Hyderabad with experience in embedded systems, robotics, drone navigation, computer vision, and hands-on STEM instruction.",

  keywords: [
    "Avinash Goyal",
    "Avinash Goyal Portfolio",
    "Avinash Goyal India",
    "avinashg0y4l",

    "AI Educator",
    "AI Trainer",
    "Robotics Educator",
    "Robotics Trainer",
    "STEM Educator",
    "STEM Trainer",
    "AI ML Workshop",
    "Robotics Workshop",
    "IoT Workshop",
    "Embedded Systems",
    "Artificial Intelligence",
    "Machine Learning",
    "Robotics",
    "IoT",
    "Technology Education",

    "Avinash Goyal JNV",
    "Avinash Goyal Navodaya",
    "Avinash Goyal JNV Workshop",
    "Jawahar Navodaya Vidyalaya",
    "JNV Workshop",
    "JNV Robotics Workshop",
    "JNV AI Workshop",
    "Navodaya Vidyalaya Workshop",
    "Navodaya AI Workshop",
    "Navodaya Robotics Workshop",
    "Navodaya STEM Workshop",
    "Navodaya Vidyalaya Samiti",
    "NVS",

    "JNV Sirpur Kagaznagar",
    "Avinash Goyal JNV Sirpur Kagaznagar",
    "Jawahar Navodaya Vidyalaya Sirpur Kagaznagar",

    "JNV Daman",
    "Avinash Goyal JNV Daman",
    "Jawahar Navodaya Vidyalaya Daman",

    "JNV Karimnagar",
    "Avinash Goyal JNV Karimnagar",
    "Jawahar Navodaya Vidyalaya Karimnagar",

    "JNV Pauri Garhwal",
    "Avinash Goyal JNV Pauri Garhwal",
    "Jawahar Navodaya Vidyalaya Pauri Garhwal",

    "JNV Pithoragarh",
    "Avinash Goyal JNV Pithoragarh",
    "Jawahar Navodaya Vidyalaya Pithoragarh",
  ],

  authors: [
    {
      name: "Avinash Goyal",
      url: "https://avinashg0y4l.github.io/portfolio",
    },
  ],

  creator: "Avinash Goyal",
  publisher: "Avinash Goyal",

  metadataBase: new URL(
    "https://avinashg0y4l.github.io/portfolio/"
  ),

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Avinash Goyal | ECE Lab, Embedded Systems & Robotics",
    description:
      "Portfolio of Avinash Goyal, Technical Assistant in the ECE Laboratory at IIIT Hyderabad. Explore projects in embedded systems, robotics, and computer vision.",
    url: "https://avinashg0y4l.github.io/portfolio/",
    siteName: "Avinash Goyal Portfolio",
    images: [
      {
        url: "/portfolio/assets/work-1.png",
        width: 800,
        height: 600,
        alt: "Traffic safety analysis project from Avinash Goyal’s portfolio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Avinash Goyal | ECE Lab, Embedded Systems & Robotics",
    description:
      "Avinash Goyal supports the ECE Laboratory at IIIT Hyderabad and works with embedded hardware, robotics, and computer vision.",
    images: ["/portfolio/assets/work-1.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google: "2JlIE7TPnWz99WASUcU3KS8TSEavXDBfBYrDz9Tg3MY",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
