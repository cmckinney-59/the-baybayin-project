import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { ProjectEntry } from "../../data/projectsData";
import { ALL_PROJECTS, getProjectProgress } from "../../data/projectsData";
import { DEFAULT_BAYBAYIN_FONT_ID } from "../../data/BaybayinData/BAYBAYIN_FONTS_DATA";
import processBaybayinText from "../../utils/TextProcessors/BaybayinTextProcessor";
import processDeseretText from "../../utils/TextProcessors/DeseretTextProcessor";
import PreviewDialog from "../../components/Dialog/PreviewDialog";
import ProjectStatusCell from "./ProjectStatusCell";

type Filter = "all" | "Baybayin" | "Aurebesh" | "Deseret";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "Baybayin", label: "Baybayin" },
  { id: "Aurebesh", label: "Aurebesh" },
  { id: "Deseret", label: "Deseret" },
];

const SAMPLE_SKIP = new Set(["a", "an", "the", "of", "ang", "ng", "ni", "mga", "sa"]);

function pdfPreviewSrc(fileUrl: string): string {
  return `${fileUrl}#page=1&view=Fit&toolbar=0&navpanes=0&scrollbar=0`;
}

function scriptSampleSource(name: string): string {
  const words = name
    .replace(/[^\p{L}\p{M}\p{N}\s'-]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  const picked =
    words.find((word) => !SAMPLE_SKIP.has(word.toLowerCase())) ??
    words[0] ??
    name;
  return picked.slice(0, 12);
}

function scriptFontClass(alphabet: string): string {
  if (alphabet === "Baybayin") return "noto-sans-baybayin";
  if (alphabet === "Deseret") return "deseret-font";
  if (alphabet === "Aurebesh") return "aurebesh-font-canon";
  return "";
}

function ScriptSample({
  alphabet,
  name,
}: {
  alphabet: string;
  name: string;
}) {
  const source = useMemo(() => scriptSampleSource(name), [name]);
  const [sample, setSample] = useState(alphabet === "Aurebesh" ? source : "");

  useEffect(() => {
    if (alphabet === "Aurebesh") {
      setSample(source);
      return;
    }

    let cancelled = false;
    const convert =
      alphabet === "Baybayin"
        ? processBaybayinText(source, false, DEFAULT_BAYBAYIN_FONT_ID, true, true)
        : alphabet === "Deseret"
          ? processDeseretText(source)
          : Promise.resolve(source);

    convert
      .then((text) => {
        if (!cancelled) setSample(text);
      })
      .catch(() => {
        if (!cancelled) setSample(source);
      });

    return () => {
      cancelled = true;
    };
  }, [alphabet, source]);

  return (
    <span className={`projectsBrowseScriptSample ${scriptFontClass(alphabet)}`}>
      {sample}
    </span>
  );
}

function BrowseItem({ project }: { project: ProjectEntry }) {
  const progress = getProjectProgress(project);
  const inProgress = project.draft != null;
  const hasCover = Boolean(inProgress && project.imageUrl);
  const slotRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const slot = slotRef.current;
    const body = bodyRef.current;
    if (!slot || !body) return;

    if (hasCover) {
      slot.style.width = "";
      return;
    }

    const sync = () => {
      const height = Math.round(body.getBoundingClientRect().height);
      if (height > 0) slot.style.width = `${height}px`;
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(body);
    return () => observer.disconnect();
  }, [hasCover]);

  return (
    <li
      className={
        inProgress
          ? "projectsBrowseItem projectsBrowseItem--progress"
          : "projectsBrowseItem"
      }
    >
      <div
        className={
          hasCover
            ? "projectsBrowseThumbSlot projectsBrowseThumbSlot--cover"
            : "projectsBrowseThumbSlot"
        }
        ref={slotRef}
      >
        {inProgress ? (
          project.imageUrl ? (
            <img
              className="projectsBrowseThumbImage"
              src={project.imageUrl}
              alt=""
              loading="lazy"
            />
          ) : (
            <div
              className="projectsBrowseThumb projectsBrowseThumb--script"
              aria-hidden="true"
            >
              <ScriptSample alphabet={project.alphabet} name={project.name} />
            </div>
          )
        ) : (
          <BrowseThumb project={project} />
        )}
      </div>
      <div className="projectsBrowseBody" ref={bodyRef}>
        <p className="projectsBrowseKicker">{project.alphabet}</p>
        <h2 className="projectsBrowseName">{project.name}</h2>
        {project.description ? (
          <p className="projectsBrowseDescription">{project.description}</p>
        ) : null}
        {inProgress ? (
          <div className="projectsBrowseProgress">
            <div className="projectsBrowseProgressMeta">
              <span>{project.draft}</span>
              <span>{progress}%</span>
            </div>
            <div
              className="projectsBrowseTrack"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${project.name}, ${project.draft}, ${progress} percent`}
            >
              <div
                className="projectsBrowseFill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="projectsBrowseActions">
            <ProjectStatusCell
              fileUrl={project.fileUrl}
              fileName={project.fileName}
              fileType={project.fileType}
            />
          </div>
        )}
      </div>
    </li>
  );
}

function BrowseThumb({ project }: { project: ProjectEntry }) {
  const [isOpen, setIsOpen] = useState(false);
  const canOpen = Boolean(project.fileUrl && project.fileType === "pdf");

  let body: ReactNode;
  if (project.fileUrl && project.fileType === "pdf") {
    body = (
      <iframe
        className="projectsBrowseThumbFrame"
        src={pdfPreviewSrc(project.fileUrl)}
        title=""
        tabIndex={-1}
      />
    );
  } else if (project.fileType === "zip") {
    body = <span className="projectsBrowseThumbLabel">ZIP</span>;
  } else {
    body = (
      <span className="projectsBrowseThumbLabel">
        {getProjectProgress(project)}%
      </span>
    );
  }

  return (
    <>
      <div className="projectsBrowseThumb">
        {body}
        {canOpen && (
          <button
            type="button"
            className="projectTilePreviewOpen"
            aria-label={`Open preview of ${project.name}`}
            onClick={() => setIsOpen(true)}
          />
        )}
      </div>
      {isOpen && project.fileUrl && (
        <PreviewDialog
          fileUrl={project.fileUrl}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

export default function ProjectBrowse() {
  const [filter, setFilter] = useState<Filter>("all");
  const [inProgressOpen, setInProgressOpen] = useState(true);

  const inProgressProjects = useMemo(
    () => ALL_PROJECTS.filter((project) => project.draft != null),
    [],
  );

  const catalogProjects = useMemo(() => {
    const finished = ALL_PROJECTS.filter((project) => project.draft == null);
    if (filter === "all") return finished;
    return finished.filter((project) => project.alphabet === filter);
  }, [filter]);

  return (
    <div className="projectsBrowse">
      <section className="projectsBrowseInProgress">
        <button
          type="button"
          className="projectsBrowseSectionToggle"
          aria-expanded={inProgressOpen}
          onClick={() => setInProgressOpen((open) => !open)}
        >
          <h2 className="projectsBrowseSectionTitle">In progress</h2>
          <span
            className={`projectsBrowseSectionIcon${inProgressOpen ? " is-open" : ""}`}
            aria-hidden="true"
          >
            ▼
          </span>
        </button>
        {inProgressOpen &&
          (inProgressProjects.length === 0 ? (
            <p className="projectProgressEmpty">No projects in progress.</p>
          ) : (
            <ul className="projectsBrowseList">
              {inProgressProjects.map((project) => (
                <BrowseItem
                  key={`${project.alphabet}-${project.name}`}
                  project={project}
                />
              ))}
            </ul>
          ))}
      </section>

      <div className="projectsBrowseFilters" role="tablist" aria-label="Filter projects">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={
              filter === item.id
                ? "projectsBrowseFilter is-selected"
                : "projectsBrowseFilter"
            }
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {catalogProjects.length === 0 ? (
        <p className="projectProgressEmpty">No projects in this group.</p>
      ) : (
        <ul className="projectsBrowseList">
          {catalogProjects.map((project) => (
            <BrowseItem
              key={`${project.alphabet}-${project.name}`}
              project={project}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
