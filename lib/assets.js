// lib/assets.js

// Detect if running in production (GitHub Pages)
const prefix =
  process.env.NODE_ENV === "production" ? "/portfolio" : "";



// --- Icons & Images ---
export const assets = {
  photoavin: `${prefix}/assets/photoavin.png`,
  user_image: `${prefix}/assets/user-image.png`,
  user_image1: `${prefix}/assets/user-image1.png`,
  code_icon: `${prefix}/assets/code-icon.png`,
  code_icon_dark: `${prefix}/assets/code-icon-dark.png`,
  edu_icon: `${prefix}/assets/edu-icon.png`,
  edu_icon_dark: `${prefix}/assets/edu-icon-dark.png`,
  project_icon: `${prefix}/assets/project-icon.png`,
  project_icon_dark: `${prefix}/assets/project-icon-dark.png`,
  vscode: `${prefix}/assets/vscode.png`,
  firebase: `${prefix}/assets/firebase.png`,
  figma: `${prefix}/assets/figma.png`,
  git: `${prefix}/assets/git.png`,
  mongodb: `${prefix}/assets/mongodb.png`,
  right_arrow_white: `${prefix}/assets/right-arrow-white.png`,
  right_arrow: `${prefix}/assets/right-arrow.png`,
  right_arrow_bold: `${prefix}/assets/right-arrow-bold.png`,
  right_arrow_bold_dark: `${prefix}/assets/right-arrow-bold-dark.png`,
  logo: `${prefix}/assets/logo.png`,
  logo_dark: `${prefix}/assets/logo-dark.png`,
  logo1: `${prefix}/assets/logo1.png`,
  mail_icon: `${prefix}/assets/mail-icon.png`,
  mail_icon_dark: `${prefix}/assets/mail-icon-dark.png`,
  profile_img: `${prefix}/assets/profile-img.png`,
  download_icon: `${prefix}/assets/download-icon.png`,
  hand_icon: `${prefix}/assets/hand-icon.png`,
  header_bg_color: `${prefix}/assets/header-bg-color.png`,
  moon_icon: `${prefix}/assets/moon-icon.png`,
  sun_icon: `${prefix}/assets/sun-icon.png`,
  arrow_icon: `${prefix}/assets/arrow-icon.png`,
  arrow_icon_dark: `${prefix}/assets/arrow-icon-dark.png`,
  menu_black: `${prefix}/assets/menu-black.png`,
  menu_white: `${prefix}/assets/menu-white.png`,
  close_black: `${prefix}/assets/close-black.png`,
  close_white: `${prefix}/assets/close-white.png`,
  web_icon: `${prefix}/assets/web-icon.png`,
  mobile_icon: `${prefix}/assets/mobile-icon.png`,
  ui_icon: `${prefix}/assets/ui-icon.png`,
  graphics_icon: `${prefix}/assets/graphics-icon.png`,
  send_icon: `${prefix}/assets/send-icon.png`,

  // --- Work / Project Images ---
  work1: `${prefix}/assets/work-1.png`,
  work2: `${prefix}/assets/work-2.png`,
  work3: `${prefix}/assets/work-3.png`,
  work4: `${prefix}/assets/work-4.png`,
  docmify: `${prefix}/assets/projects/docmify.png`,
  sentinelEyeDemo: `${prefix}/assets/projects/sentineleye-elcia.jpg`,
  minidroneModel: `${prefix}/assets/projects/raptor-minidrone-model.png`,
  designPortfolio: `${prefix}/assets/projects/designwithraghusite.gif`,
  bottlecar_robor: `${prefix}/assets/projects/bottlecar_robor.gif`,
  usd_to_currency_converter: `${prefix}/assets/projects/usdcurrencyconverter.png`,
  jnv_workshop: `${prefix}/assets/JNV_preview_portfolio.jpg`,

  // --- Certificates ---
  cert1: `${prefix}/assets/certificates/SAP_Certificate.png`,
  cert2: `${prefix}/assets/certificates/salesforce.png`,
  cert3: `${prefix}/assets/certificates/Github.png`,
  cert4: `${prefix}/assets/certificates/IT_essential.png`,
  cert5: `${prefix}/assets/certificates/Kodacy.png`,
  cert6: `${prefix}/assets/certificates/tcs_codevita.png`,
  cert7: `${prefix}/assets/certificates/certificat_add_a-01.png`,
  cert8: `${prefix}/assets/certificates/certificat_add_a-03.png`,
  cert9: `${prefix}/assets/certificates/certificat_add_a-04.png`,
  cert10: `${prefix}/assets/certificates/certificat_add_a-05.png`,
  cert11: `${prefix}/assets/certificates/certificat_add_a-06.png`,
  cert12: `${prefix}/assets/certificates/certificat_add_a-08.png`,


  //--resume--
  resume: `${prefix}/assets/Avinash_resume.pdf`,
};

// --- Services ---
export const serviceData = [
  {
    icon: assets.web_icon,
    title: "Embedded Systems & IoT",
    description: "Arduino and ESP32 prototyping, microcontroller programming, and sensor interfacing.",
  },
  {
    icon: assets.mobile_icon,
    title: "Robotics & Computer Vision",
    description: "Drone navigation, image and video analysis, and model evaluation using precision and recall.",
  },
  {
    icon: assets.ui_icon,
    title: "Digital Design & FPGA",
    description: "Verilog HDL, RTL simulation and synthesis, and FPGA workflows with Yosys, Icarus Verilog, and GTKWave.",
  },
  {
    icon: assets.graphics_icon,
    title: "Lab Support & STEM Instruction",
    description: "Hands-on instruction, electronics testing, PCB assembly, and hardware troubleshooting.",
  },
];

// --- Info List ---
export const infoList = [
  {
    icon: assets.code_icon,
    iconDark: assets.code_icon_dark,
    title: "Programming",
    description:
      "C, C++, Python, MATLAB",
  },
  {
    icon: assets.edu_icon,
    iconDark: assets.edu_icon_dark,
    title: "Education",
    description: "B.Tech in Electronics & Communication Engineering, Bihar Engineering University, 2021–2025",
  },
  {
    icon: assets.project_icon,
    iconDark: assets.project_icon_dark,
    title: "Current role",
    description: "Technical Assistant, ECE Laboratory at IIIT Hyderabad",
  },
];

// --- Tools ---
export const toolsData = [
  "MATLAB / Simulink",
  "ROS",
  "Gazebo",
  "Proteus",
  "OpenLane / Sky130",
  "Git",
  "Docker",
];
