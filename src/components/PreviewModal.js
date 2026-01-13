export default function PreviewModal({
    shirt,
    onClose,
    wishlisted,
    onToggleWishlist,
}) {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close */}
                <button className="modal-close" onClick={onClose}>
                    ✕
                </button>

                {/* ❤️ Wishlist heart (same as card) */}
                <button
                    className={`modal-heart ${wishlisted ? "active" : ""}`}
                    onClick={() => onToggleWishlist(shirt.id)}
                    title="Add to wishlist"
                >
                    ❤️
                </button>

                {/* Image */}
                <img
                    src={`/images/${shirt.image}`}
                    alt={shirt.id}
                    className="modal-image"
                />

                {/* Details */}
                <div className="modal-details">
                    <h2>{shirt.id}</h2>

                    {/* Colors – same style as grid */}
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
        </div>
    );
}
