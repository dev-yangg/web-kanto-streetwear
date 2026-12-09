import React from "react";
import FieldGroup from "./FieldGroup";

const topicOptions = ["General", "Collab", "Stockist"];

export default function TopicPicker() {
  return (
    <FieldGroup fieldLabel="TOPIC">
      <div className="flex flex-wrap gap-3">
        {topicOptions.map((topic, i) => (
          <label key={topic} className="relative">
            <input
              type="radio"
              name="topic"
              value={topic.toLowerCase()}
              defaultChecked={i === 0}
              className="peer sr-only"
            />
            <span className="block text-small lg:text-regular cursor-pointer border-2 border-current px-4 md:px-6 py-2 font-bold uppercase peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
              {topic}
            </span>
            <span className="absolute inset-0 -z-10 bg-accent [clip-path:ellipse(75%_0%_at_50%_100%)] transition-[clip-path_background-color] duration-500 ease-out peer-hover:[clip-path:ellipse(75%_150%_at_50%_100%)] peer-focus-visible:[clip-path:ellipse(75%_150%_at_50%_100%)] peer-checked:[clip-path:ellipse(75%_150%_at_50%_100%)] motion-reduce:transition-none delay-150"></span>
          </label>
        ))}
      </div>
    </FieldGroup>
  );
}
