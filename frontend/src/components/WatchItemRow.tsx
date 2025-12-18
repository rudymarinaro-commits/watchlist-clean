import type { WatchItem } from "../types";


type Props = {
    item: WatchItem;
    draft?: { rating: number | ""; notes: string };
    onStartEdit: () => void;
    onCancelEdit: () => void;
    onSaveEdit: () => void;
    onDelete: () => void;
    onDraftChange: (draft: { rating: number | ""; notes: string }) => void;
};

export default function WatchItemRow({
    item,
    draft,
    onStartEdit,
    onCancelEdit,
    onSaveEdit,
    onDelete,
    onDraftChange,
}: Props) {
    return (
        <li>
            <div>
                <strong>{item.title}</strong> ({item.type})
            </div>

            {draft ? (
                <>
                    <input
                        type="number"
                        value={draft.rating}
                        onChange={(e) =>
                            onDraftChange({
                                ...draft,
                                rating: e.target.value === "" ? "" : Number(e.target.value),
                            })
                        }
                    />
                    <input
                        value={draft.notes}
                        onChange={(e) =>
                            onDraftChange({ ...draft, notes: e.target.value })
                        }
                    />
                    <button onClick={onSaveEdit}>Salva</button>
                    <button onClick={onCancelEdit}>Annulla</button>
                </>
            ) : (
                <>
                    <div>Rating: {item.rating ?? "—"}</div>
                    <div>Note: {item.notes || "—"}</div>
                    <button onClick={onStartEdit}>Modifica</button>
                </>
            )}

            <button onClick={onDelete}>Delete</button>
        </li>
    );
}
