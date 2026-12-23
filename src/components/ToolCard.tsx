import type { ToolCallRecord } from "../hooks/useAI";
import Icon, { type IconName } from "./Icon";

const TOOL_META: Record<
  string,
  { icon: IconName; label: string; verb: string }
> = {
  navigate: { icon: "arrow-right", label: "Go to page", verb: "Opening" },
  open_in_new_tab: { icon: "external", label: "Open in new tab", verb: "Opening" },
  search: { icon: "search", label: "Search", verb: "Searching" },
  new_tab: { icon: "plus", label: "New tab", verb: "Opening" },
  close_current_tab: { icon: "close", label: "Close tab", verb: "Closing" },
  list_tabs: { icon: "tabs", label: "List tabs", verb: "Reading" },
  get_current_page: { icon: "page", label: "Read page", verb: "Reading" },
  set_search_engine: { icon: "search", label: "Change search engine", verb: "Updating" },
  set_accent_color: { icon: "palette", label: "Change accent colour", verb: "Updating" },
  set_homepage: { icon: "home", label: "Change homepage", verb: "Updating" },
};

interface ToolCardProps {
  record: ToolCallRecord;
}

export default function ToolCard({ record }: ToolCardProps) {
  const meta = TOOL_META[record.name] ?? {
    icon: "extensions",
    label: record.name,
    verb: "Running",
  };

  const argEntries = Object.entries(record.arguments ?? {}).filter(
    ([, v]) => v !== undefined && v !== null && v !== ""
  );

  return (
    <div className={`nova-tool nova-tool--${record.state}`}>
      <div className="nova-tool-icon">
        <Icon name={meta.icon} size={14} />
      </div>

      <div className="nova-tool-body">
        <div className="nova-tool-header">
          <span className="nova-tool-label">{meta.label}</span>
          <span className="nova-tool-state">
            {record.state === "running" && (
              <>
                <span className="nova-tool-dot" />
                {meta.verb}…
              </>
            )}
            {record.state === "success" && "Done"}
            {record.state === "error" && "Failed"}
          </span>
        </div>

        {argEntries.length > 0 && (
          <div className="nova-tool-args">
            {argEntries.map(([k, v]) => (
              <div className="nova-tool-arg" key={k}>
                <span className="nova-tool-arg-key">{k}</span>
                <span className="nova-tool-arg-value">
                  {typeof v === "string" ? v : JSON.stringify(v)}
                </span>
              </div>
            ))}
          </div>
        )}

        {record.result && (
          <div className="nova-tool-result">{record.result.message}</div>
        )}
      </div>
    </div>
  );
}