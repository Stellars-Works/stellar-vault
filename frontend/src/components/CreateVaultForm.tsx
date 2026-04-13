import { FormEvent, useState } from "react";

interface CreateVaultFormProps {
  onCreate: (payload: {
    name: string;
    tagline: string;
    summary: string;
    maintainer: string;
    repoUrl: string;
    assetCode: string;
    targetAmount: number;
  }) => Promise<void>;
}

export function CreateVaultForm({ onCreate }: CreateVaultFormProps) {
  const [form, setForm] = useState({
    name: "Stellar Maintainer Playbook",
    tagline: "A contributor-first handbook for grants, bounties, and releases.",
    summary:
      "This vault would fund docs, templates, and automation that help open-source maintainers run healthier public projects.",
    maintainer: "GMAINTAINEREXAMPLEACCOUNT0000000000000000000000",
    repoUrl: "https://github.com/example/stellar-maintainer-playbook",
    assetCode: "XLM",
    targetAmount: 1800,
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onCreate(form);
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Create a vault</h2>
        <span>MVP create flow</span>
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
        </label>
        <label>
          Asset
          <input
            value={form.assetCode}
            onChange={(event) => setForm({ ...form, assetCode: event.target.value })}
          />
        </label>
        <label className="wide">
          Tagline
          <input
            value={form.tagline}
            onChange={(event) => setForm({ ...form, tagline: event.target.value })}
          />
        </label>
        <label className="wide">
          Summary
          <textarea
            rows={4}
            value={form.summary}
            onChange={(event) => setForm({ ...form, summary: event.target.value })}
          />
        </label>
        <label className="wide">
          Maintainer address
          <input
            value={form.maintainer}
            onChange={(event) => setForm({ ...form, maintainer: event.target.value })}
          />
        </label>
        <label className="wide">
          Repo URL
          <input
            value={form.repoUrl}
            onChange={(event) => setForm({ ...form, repoUrl: event.target.value })}
          />
        </label>
        <label>
          Target amount
          <input
            type="number"
            min="1"
            value={form.targetAmount}
            onChange={(event) =>
              setForm({ ...form, targetAmount: Number(event.target.value) })
            }
          />
        </label>
        <button type="submit">Create demo vault</button>
      </form>
    </section>
  );
}

