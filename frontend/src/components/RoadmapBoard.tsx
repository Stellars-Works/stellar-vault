import { OpenIssue } from "../types";

interface RoadmapBoardProps {
  issues: OpenIssue[];
}

export function RoadmapBoard({ issues }: RoadmapBoardProps) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Open issue backlog</h2>
        <span>Ready for public contributors</span>
      </div>
      <div className="issue-grid">
        {issues.map((issue) => (
          <article key={issue.id} className="issue-card">
            <div className="issue-meta">
              <span className="badge">{issue.area}</span>
              <span className="badge">{issue.difficulty}</span>
            </div>
            <h3>{issue.title}</h3>
            <p>{issue.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
