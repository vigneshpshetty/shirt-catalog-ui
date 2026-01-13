export default function ShirtCard({
    shirt,
    wishlisted,
    onToggleWishlist,
    onPreview,
}) {
    return (
        <div className="card">
            {/* ❤️ Hover Heart */}
            <button
                className={`hover-heart ${wishlisted ? "active" : ""}`}
                onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(shirt.id);
                }}
                title="Add to wishlist"
            >
                ❤️
            </button>

            {/* Image click opens modal */}
            <img
                src={`/images/${shirt.image}`}
                alt={shirt.id}
                className="card-image"
                onClick={() => onPreview(shirt)}   // ✅ modal restored
            />

            <div className="card-body">
                <h3>{shirt.id}</h3>
                <div className="colors">
                    <span className="primary">{shirt.primaryColor}</span>
                    {shirt.secondaryColors?.map((c) => (
                        <span key={c} className="secondary">
                            {c}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
