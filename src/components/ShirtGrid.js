import ShirtCard from "./ShirtCard";

export default function ShirtGrid({
    shirts,
    wishlist,
    onToggleWishlist,
    onPreview,
}) {
    return (
        <div className="grid">
            {shirts.map((shirt) => (
                <ShirtCard
                    key={shirt.id}
                    shirt={shirt}
                    wishlisted={wishlist.includes(shirt.id)}
                    onToggleWishlist={onToggleWishlist}
                    onPreview={onPreview}
                />
            ))}
        </div>
    );
}
