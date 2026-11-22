
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

function Explore() {
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchFoods() {
            try {
                const response = await api.get("/api/food/");
                setFoods(response.data.foodItems || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load food videos."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchFoods();
    }, []);

    if (loading) {
        return <div className="page-message">Discovering delicious food...</div>;
    }

    if (error) {
        return <div className="page-message error-text">{error}</div>;
    }

    return (
        <main className="explore-page">
            <div className="explore-heading">
                <div>
                    <p className="eyebrow">YOUR FOOD DISCOVERY FEED</p>
                    <h1>Find your next craving.</h1>
                    <p>Explore dishes and discover something new.</p>
                </div>
            </div>

            {foods.length === 0 ? (
                <section className="empty-state">
                    <h2>No food videos yet.</h2>
                    <p>Be the first to discover something delicious.</p>
                    <Link to="/" className="primary-button button-link">
                        Back to home
                    </Link>
                </section>
            ) : (
                <section className="food-grid">
                    {foods.map((food) => (
                        <article className="food-card" key={food._id}>
                            <div className="food-video">
                                <video
                                    src={food.video}
                                    controls
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                />
                            </div>

                            <div className="food-details">
                                <h2>{food.name}</h2>
                                <p>{food.description || "Freshly shared on CraveLoop."}</p>
                                <strong>₹{food.price}</strong>
                            </div>
                        </article>
                    ))}
                </section>
            )}
        </main>
    );
}

export default Explore;
