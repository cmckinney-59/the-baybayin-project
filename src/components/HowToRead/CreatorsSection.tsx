import CollapsibleSection from "../CollapsibleSection/CollapsibleSection";

const CREATORS = [
  {
    name: "ScriptWorks",
    href: "https://www.instagram.com/the_baybayin_project/",
  },
] as const;

export default function CreatorsSection() {
  return (
    <CollapsibleSection title="Creators" defaultExpanded={false}>
      <ul className="creators-list">
        {CREATORS.map((creator) => (
          <li key={creator.name}>
            <a
              className="link creators-name"
              href={creator.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {creator.name}
            </a>
          </li>
        ))}
      </ul>
    </CollapsibleSection>
  );
}
