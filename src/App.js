import React, { useEffect, useState } from "react";
import ShirtGrid from "./components/ShirtGrid";
import ColorFilter from "./components/ColorFilter";
import PreviewModal from "./components/PreviewModal";

const normalize = (v) => v?.toLowerCase().trim();

function App() {
    const [shirts, setShirts] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedColors, setSelectedColors] = useState([]);
    const [showWishlist, setShowWishlist] = useState(false);
    const [previewShirt, setPreviewShirt] = useState(null);
    const [copySuccess, setCopySuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


    const [wishlist, setWishlist] = useState(() =>
        JSON.parse(localStorage.getItem("wishlist") || "[]")
    );

    // Load shirts
    useEffect(() => {
        fetch("/shirts.json")
            .then((res) => res.json())
            .then((data) => {
                const unique = Object.values(
                    data.reduce((acc, s) => {
                        acc[s.id] = s;
                        return acc;
                    }, {})
                );
                setShirts(unique);
            });
    }, []);

    // Persist wishlist
    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }, [wishlist]);

    useEffect(() => {
        if (wishlist.length === 0 && showWishlist) {
            setShowWishlist(false);
        }
    }, [wishlist, showWishlist]);

    const triggerLoading = () => {
        setIsLoading(true);

        requestAnimationFrame(() => {
            setTimeout(() => {
                setIsLoading(false);
            }, 300);
        });
    };



    const toggleWishlist = (id) => {
        setWishlist((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    const copyWishlist = () => {
        if (!wishlist.length) return;

        const textToCopy = wishlist.join(" ");

        navigator.clipboard.writeText(textToCopy).then(() => {
            setCopySuccess(true);

            setTimeout(() => {
                setCopySuccess(false);
            }, 2000);
        });
    };


    const filteredShirts = shirts.filter((shirt) => {
        if (showWishlist && !wishlist.includes(shirt.id)) return false;

        if (search) {
            const terms = search
                .toLowerCase()
                .split(/\s+/)
                .map((t) => t.trim())
                .filter(Boolean);

            // Exact match only
            if (!terms.includes(shirt.id.toLowerCase())) {
                return false;
            }
        }


        if (!selectedColors.length) return true;

        const colors = [
            shirt.primaryColor,
            ...(shirt.secondaryColors || []),
        ].map(normalize);

        return selectedColors.map(normalize).some((c) => colors.includes(c));
    });

    return (
        <div className="app">
            <header className="header-container">
                <div className="header-left">
                    🎨 The Apparel Gallery
                    <div className="sub-header">
                        Find • Like • Shortlist Designs
                    </div>
                </div>

                <div className="header-right">
                    <span className="created-by">Created by Vignesh P</span>
                    <a
                        href="https://www.linkedin.com/in/vigneshpshetty/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="linkedin-link"
                        title="View LinkedIn profile"
                    >
                        in
                    </a>
                </div>
            </header>


            {/* Top Controls */}
            <div className="top-controls">
                <input
                    className="search-input"
                    placeholder="Search PE codes (e.g. PE016 PE048)"
                    value={search}
                    onChange={(e) => {
                        triggerLoading();
                        setSearch(e.target.value);
                    }}
                />

                <button
                    className={`wishlist-btn ${showWishlist ? "active" : ""}`}
                    onClick={() => {
                        triggerLoading();
                        setShowWishlist(!showWishlist);
                    }}
                >
                    ❤️ Wishlist ({wishlist.length})
                </button>

                <button
                    className="copy-wishlist-btn"
                    onClick={copyWishlist}
                    disabled={wishlist.length === 0}
                >
                    📋 Copy Wishlist
                </button>

            </div>

            <ColorFilter
                shirts={shirts}
                selectedColors={selectedColors}
                setSelectedColors={setSelectedColors}
                onColorChange={triggerLoading}
            />

            <ShirtGrid
                shirts={filteredShirts}
                wishlist={wishlist}
                onToggleWishlist={toggleWishlist}
                onPreview={setPreviewShirt}
            />

            {previewShirt && (
                <PreviewModal
                    shirt={previewShirt}
                    onClose={() => setPreviewShirt(null)}
                    wishlisted={wishlist.includes(previewShirt.id)}
                    onToggleWishlist={toggleWishlist}
                />
            )}

            {copySuccess && (
                <div className="copy-toast">
                    ✅ Wishlist copied successfully!
                </div>
            )}

            {isLoading && (
                <div className="loading-overlay">
                    <div className="spinner"></div>
                    <div className="loading-text">Loading designs…</div>
                </div>
            )}

        </div>
    );
}

export default App;
