const COLOR_MAP = {
    Black: "#000",
    Blue: "#2563eb",
    Green: "#16a34a",
    Grey: "#6b7280",
    Maroon: "#7f1d1d",
    Navy: "#1e293b",
    Orange: "#f97316",
    Pink: "#ec4899",
    Purple: "#7c3aed",
    Red: "#dc2626",
    Teal: "#0d9488",
    White: "#fff",
    Yellow: "#facc15",
    "Neon Green": "#39ff14",
    "Neon Yellow": "#eaff00",
};

export default function ColorFilter({
    shirts,
    selectedColors,
    setSelectedColors,
    onColorChange, // ✅ NEW
}) {
    const colorSet = new Set();

    shirts.forEach((s) => {
        if (s.primaryColor) colorSet.add(s.primaryColor);
        s.secondaryColors?.forEach((c) => colorSet.add(c));
    });

    const toggle = (color) => {
        // 🔑 Trigger loader BEFORE state update
        if (onColorChange) {
            onColorChange();
        }

        setSelectedColors((prev) =>
            prev.includes(color)
                ? prev.filter((c) => c !== color)
                : [...prev, color]
        );
    };

    return (
        <div className="filter-box">
            <h4>Filter by Color</h4>

            <div className="color-chip-grid">
                {[...colorSet].sort().map((color) => {
                    const isActive = selectedColors.includes(color);

                    return (
                        <button
                            key={color}
                            className={`color-chip ${isActive ? "active" : ""}`}
                            onClick={() => toggle(color)}
                        >
                            <span
                                className="swatch"
                                style={{ backgroundColor: COLOR_MAP[color] || "#ccc" }}
                            />
                            <span className="label">{color}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
