import React, { useState } from "react";
import { fetchUserByPhone } from "../services/api";

function PhoneSearch() {
    const [phone, setPhone] = useState("");
    const [customer, setCustomer] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        setError("");
        setCustomer(null);

        if (!phone.trim()) {
            setError("Please enter a phone number");
            return;
        }

        setLoading(true);
        try {
            const userData = await fetchUserByPhone(phone.trim());
            setCustomer(userData);
        } catch (err) {
            setError(err.message || "Something went wrong");
        }
        setLoading(false);
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <h3 className="mb-4">Search Customer by Phone Number</h3>

            <div className="mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={loading}
                />
            </div>

            <div className="mb-3">
                <button
                    className="btn btn-primary"
                    onClick={handleSearch}
                    disabled={loading}
                >
                    {loading ? "Searching..." : "Search"}
                </button>
            </div>

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            {customer && (
                <div className="card mt-4">
                    <div className="card-body">
                        <h5 className="card-title">{customer.name}</h5>
                        <p className="card-text">Phone: {customer.phone}</p>
                        <p className="card-text">Email: {customer.email}</p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default PhoneSearch;
