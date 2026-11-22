
import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/useAuth";

function PartnerDashboard() {
    const { foodPartner } = useAuth();

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [video, setVideo] = useState(null);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [uploading, setUploading] = useState(false);

    async function handleUpload(event) {
        event.preventDefault();

        setMessage("");
        setError("");

        if (!video) {
            setError("Please select a video first.");
            return;
        }

        if (!video.type.startsWith("video/")) {
            setError("Please select a valid video file.");
            return;
        }

        const formData = new FormData();

        formData.append("name", name);
        formData.append("description", description);
        formData.append("price", price);
        formData.append("video", video);

        setUploading(true);

        try {
            const response = await api.post(
                "/api/food/",
                formData
            );

            setMessage(response.data.message || "Video uploaded successfully!");

            setName("");
            setDescription("");
            setPrice("");
            setVideo(null);

            event.target.reset();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Video upload failed. Please try again."
            );
        } finally {
            setUploading(false);
        }
    }

    return (
        <main className="dashboard-page">
            <section className="dashboard-welcome">
                <p className="eyebrow">PARTNER STUDIO</p>
                <h1>Welcome, {foodPartner?.name || "Food partner"}.</h1>
                <p>Share your food with the CraveLoop community.</p>
            </section>

            <section className="upload-card">
                <h2>Upload a food reel</h2>
                <p className="muted">
                    Add your dish details and upload a video.
                </p>

                <form onSubmit={handleUpload}>
                    <label>Food name</label>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Example: Cheesy Pizza"
                        required
                    />

                    <label>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Describe your dish..."
                        rows="4"
                    />

                    <label>Price (₹)</label>
                    <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="Enter price"
                        required
                    />

                    <label>Food video</label>
                    <input
                        type="file"
                        accept="video/*"
                        onChange={(e) => setVideo(e.target.files?.[0] || null)}
                        required
                    />

                    {video && (
                        <p className="muted">Selected: {video.name}</p>
                    )}

                    {error && <p className="form-error">{error}</p>}
                    {message && <p className="form-success">{message}</p>}

                    <button className="primary-button" disabled={uploading}>
                        {uploading ? "Uploading video..." : "Publish food reel"}
                    </button>
                </form>
            </section>
        </main>
    );
}

export default PartnerDashboard;
