import React from "react";
import Form from "../components/contact/Form";
import ContactList from "../components/contact/ContactList";
import CustomAccordion from "../components/contact/CustomAccordion";
import { formatWithLeadingZero } from "../lib/utils/common";

const faqs = [
  {
    question: "Where can I buy KANTŌ?",
    answer:
      "You can find KANTŌ at our official stockists nationwide. Check the Stockists page for the full list.",
  },
  {
    question: "Do you ship outside Manila?",
    answer:
      "Yes. We ship nationwide across the Philippines. Orders from Metro Manila usually arrive within 2 to 4 business days, and provincial orders within 5 to 10 business days. Shipping fees are calculated at checkout based on your location. We don't offer international shipping yet.",
  },
  {
    question: "Can I collaborate with the label?",
    answer:
      "We're open to collaborations with artists, photographers, musicians, and fellow labels who share our Kantō-meets-Manila approach to streetwear. Send us a short pitch with your portfolio or past work through the Contact page, and we'll get back to you if there's a fit.",
  },
  {
    question: "How do I become a stockist?",
    answer:
      "We work with independent stores that carry streetwear and share our street-corner culture. To apply, send us your store name, location, and a link to your socials or website through the Contact page. We'll reply with our wholesale terms and minimum order details.",
  },
];

export default function contact() {
  return (
    <main>
      <div className="content-boundary">
        <h1 className="page-title py-3">Say hello</h1>

        {/* FORM AND EMAIL ADDRESS SECTION */}
        <section className="relative mt-8 md:pb-0">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-x-7 gap-y-8">
            <Form className="flex-2 md:py-4" />
            <div
              aria-hidden="true"
              className="block w-full h-0.5 md:w-0.5 md:h-full bg-current"></div>
            <ContactList className="flex-1 md:py-4" />
          </div>
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-full h-0.5 bg-current"></div>
          <div
            aria-hidden="true"
            className="hidden md:block absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-0.5 bg-current"></div>
        </section>

        {/* FAQs SECTION*/}

        <section className="mt-6 mb-16">
          <h2 className="text-heading-2 section-title leading-none py-4">
            BEFORE YOU ASK
          </h2>
          <ul>
            {faqs.map(({ question, answer }, index) => {
              return (
                <li key={`${index}-${question}`}>
                  <CustomAccordion
                    heading={question}
                    numericMarker={formatWithLeadingZero(index + 1)}>
                    <p>{answer}</p>
                  </CustomAccordion>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
