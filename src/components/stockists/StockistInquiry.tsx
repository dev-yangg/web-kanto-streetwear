import React from "react";
import Form from "./Form";

export default function StockistInquiry() {
  return (
    <section className="bg-surface">
      <div className="content-boundary section-block-padding grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-8">
        <hgroup className="flex flex-col gap-y-5 lg:py-4">
          <h2 className="section-title text-heading-4 min-[52rem]:text-heading-3">
            Want to stock KANTŌ?
          </h2>
          <p className="inline-block leading-snug w-[min(460px,100%)]">
            Partner with us and bring KANTŌ to more corners. Get in touch with
            our team.
          </p>
        </hgroup>

        {/* Divider */}
        <div
          aria-hidden="true"
          className="bg-current hidden md:block md:w-[0.1rem] md:h-full lg:mx-8"></div>
        {/* ******* */}

        <Form className="lg:py-4" />
      </div>
    </section>
  );
}
