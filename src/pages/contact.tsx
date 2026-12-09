import React from "react";
import Form from "../components/contact/Form";
import ContactList from "../components/contact/ContactList";

export default function contact() {
  return (
    <main>
      <div className="content-boundary">
        <h1 className="page-title py-3">Say hello</h1>
        <section className="py-8 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-x-7 gap-y-8">
          <Form className="flex-2" />
          <div
            aria-hidden="true"
            className="block w-full h-0.5 md:w-0.5 md:h-full bg-current"></div>
          <ContactList className="flex-1" />
        </section>
      </div>
    </main>
  );
}
