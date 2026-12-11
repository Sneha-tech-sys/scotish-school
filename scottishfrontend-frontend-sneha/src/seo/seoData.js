import { ROUTES } from "../constants/routes";

const BASE_URL = window.location.origin;

export const seoData = {
  home: {
    title: "Best Private CBSE School in Gurgaon/Gurugram",

    description:
      "Looking for the best private CBSE school near Sector 102 Gurgaon? Discover world class learning at Scottish High in Dwarka Expressway Gurgaon, Haryana.",

    keywords: "Best CBSE schools in Gurgaon, Gurgaon Schools, School near me",

    image: `${BASE_URL}/images/seo/home.webp`,

    url: `${BASE_URL}${ROUTES.HOME}`,
  },

  nursery_school: {
    title: "Best Nursery School in Gurgaon | Scottish High School",

    description:
      "Scottish High School offers the best nursery school in Gurgaon with a nurturing environment, play-based learning, and experienced educators for your child's early years.",

    keywords:
      "best nursery school in Gurgaon, nursery admission Gurgaon, preschool Gurgaon",

    image: `${BASE_URL}/images/seo/nursery-school.webp`,

    url: `${BASE_URL}${ROUTES.ACADEMICS.NURSERY_SCHOOL}`,
  },

  primarySchool: {
    title: "Best Primary Schools in Gurgaon | Scottish High School",

    description:
      "Looking for the best primary school in Gurgaon? Discover Scottish High School, safe campus, holistic learning and strong academic results. Visit to know more.",

    keywords:
      "best primary school in Gurgaon, primary school admission Gurgaon, CBSE primary school, Scottish High School, schools in Gurgaon",

    image: `${BASE_URL}/images/primary-school.webp`,

    url: `${BASE_URL}/primary-school-in-gurgaon`,
  },

  DelhiNCR: {
    title: "Best Primary Schools in Delhi NCR | Scottish High School",

    description:
      "Searching for the best primary school in Delhi NCR? Scottish High School offers holistic education, experienced faculty, modern infrastructure, and strong academics.",

    keywords:
      "best primary school in Delhi NCR, top schools in Delhi NCR, CBSE primary school Delhi NCR, Scottish High School",

    image: `${BASE_URL}/images/primary-school-delhi-ncr.webp`,

    url: `${BASE_URL}/primary-school-in-delhi-ncr`,
  },
};
