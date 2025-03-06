import React from "react";
import {tools} from './Data/ToolsIcon'

interface ToolType {
  name: string;
  icon: React.ReactNode;
  color: string;
  link: string;
}
const Tools: React.FC = () => {
  return (
    <section className="px-4 py-10 text-center">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
        Tools & Technologies
      </h1>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-6 justify-items-center">
        {tools.map((tool: ToolType, index: number) => (
          <a
            key={index}
            href={tool.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center space-y-2 hover:scale-105 transition-transform"
          >
            <span className="text-5xl" style={{ color: tool.color }}>
              {tool.icon}
            </span>
            <p className="text-sm md:text-base font-medium text-gray-700">
              {tool.name}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Tools;
