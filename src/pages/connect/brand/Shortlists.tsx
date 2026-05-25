import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/ConnectAuth";
import { PageHeader } from "@/components/connect/PageHeader";
import { SectionCard } from "@/components/connect/SectionCard";
import { EmptyState } from "@/components/connect/EmptyState";
import { Button } from "@/components/ui/button";
import { Sparkles, Plus, X, Trash2 } from "lucide-react";
import { toast } from "sonner";

// TODO(real-data): persist to a `brand_shortlists` table when added.
// For now we use localStorage keyed by brand user id.

type Shortlist = { id: string; name: string; influencerIds: string[]; createdAt: string };

const storageKey = (uid: string) => `revenhaus.shortlists.${uid}`;

const Shortlists = () => {
  const { user } = useAuth();
  const [lists, setLists] = useState<Shortlist[]>([]);
  const [newName, setNewName] = useState("");

  useEffect(() => {
    if (!user) return;
    const raw = localStorage.getItem(storageKey(user.id));
    setLists(raw ? JSON.parse(raw) : []);
  }, [user]);

  const save = (next: Shortlist[]) => {
    if (!user) return;
    setLists(next);
    localStorage.setItem(storageKey(user.id), JSON.stringify(next));
  };

  const add = () => {
    if (!newName.trim()) return;
    save([
      ...lists,
      { id: crypto.randomUUID(), name: newName.trim(), influencerIds: [], createdAt: new Date().toISOString() },
    ]);
    setNewName("");
    toast.success("Shortlist created");
  };

  const remove = (id: string) => save(lists.filter((l) => l.id !== id));

  return (
    <div>
      <PageHeader
        eyebrow="curation"
        title="shortlists"
        description="Organize creators you're interested in across briefs. Saved on this device until v2 sync."
      />

      <SectionCard title="create a list">
        <div className="flex gap-2">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="e.g. Q1 launch — fitness micro"
            className="flex-1 px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm"
            onKeyDown={(e) => e.key === "Enter" && add()}
          />
          <Button onClick={add} className="lowercase rounded-full gap-2">
            <Plus className="w-4 h-4" /> create
          </Button>
        </div>
      </SectionCard>

      <div className="mt-6">
        {lists.length === 0 ? (
          <EmptyState
            icon={Sparkles}
            title="no shortlists yet"
            description="Build your first list above. You can add creators to a list from the Discover page."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lists.map((l) => (
              <div key={l.id} className="border border-foreground/10 rounded-xl p-5 bg-card/40">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-display text-xl">{l.name}</div>
                    <div className="text-[10px] font-mono uppercase tracking-spaced text-foreground/40 mt-1">
                      {l.influencerIds.length} creator{l.influencerIds.length === 1 ? "" : "s"}
                    </div>
                  </div>
                  <button
                    onClick={() => remove(l.id)}
                    className="text-foreground/40 hover:text-red-500 p-1"
                    aria-label="Delete list"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                {l.influencerIds.length === 0 && (
                  <div className="mt-4 text-xs text-foreground/50 border border-dashed border-foreground/15 rounded-lg p-4 text-center">
                    Empty — add creators from Discover.
                  </div>
                )}
                {l.influencerIds.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {l.influencerIds.map((id) => (
                      <span
                        key={id}
                        className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-1 rounded-full bg-foreground/5"
                      >
                        {id.slice(0, 8)}
                        <button
                          onClick={() =>
                            save(
                              lists.map((x) =>
                                x.id === l.id
                                  ? { ...x, influencerIds: x.influencerIds.filter((i) => i !== id) }
                                  : x,
                              ),
                            )
                          }
                          className="text-foreground/40 hover:text-red-500"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 text-[10px] font-mono uppercase tracking-spaced text-foreground/40">
        shortlists are saved on this device.
      </div>
    </div>
  );
};

export default Shortlists;
