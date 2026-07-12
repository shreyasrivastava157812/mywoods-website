import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaPlus, FaTachometerAlt } from "react-icons/fa";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

const CMS = () => {
    const [id, setId] = useState(null);
    const [idData, setIdData] = useState(null);

    // ________________ POST & PUT FORM STATE ________________
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [color, setColor] = useState("Light Red");
    const [density, setDensity] = useState(770);
    const [origin, setOrigin] = useState("USA");
    const [pricePerUnit, setPricePerUnit] = useState(45.5);
    const [type, setType] = useState("hardwood");
    const [available, setAvailable] = useState(true);

    const clearForm = () => {
        setName("");
        setDescription("");
        setColor("Light Red");
        setDensity(770);
        setOrigin("USA");
        setPricePerUnit(45.5);
        setType("hardwood");
        setAvailable(true);
    };

    // ________________ MODAL for add woods ________________
    const [show, setShow] = useState(false);
    const handleClose = () => {
        clearForm();
        setShow(false);
    };
    const handleShow = () => setShow(true);

    // ________________ MODAL for delete woods ________________
    const [showDelete, setShowDelete] = useState(false);
    const handleCloseDelete = () => setShowDelete(false);
    const handleShowDelete = (id) => {
        setId(id);
        setShowDelete(true);
    };

    // ________________ MODAL for edit woods ________________
    const [showEdit, setShowEdit] = useState(false);
    const handleCloseEdit = () => {
        clearForm();
        setShowEdit(false);
    };
    const handleShowEdit = (data) => {
        setIdData(data);
        setName(data.name || "");
        setDescription(data.description || "");
        setColor(data.color || "Light Red");
        setDensity(data.density || 770);
        setOrigin(data.origin || "USA");
        setPricePerUnit(data.pricePerUnit || 45.5);
        setType(data.type || "hardwood");
        setAvailable(data.available !== undefined ? data.available : true);
        setShowEdit(true);
    };

    // ________________ GET API CALL ________________
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const callAPI = async () => {
        setLoading(true);
        try {
            const response = await fetch("https://mywoods-api.onrender.com/api/woods", {
                method: "GET",
            });
            const result = await response.json();
            console.log("API Fetch Result:", result);
            setData(result);
        } catch (error) {
            console.error("Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        callAPI();
    }, []);

    // ________________ POST API CALL ________________
    const callPostAPI = async () => {
        try {
            const raw = {
                name: name,
                type: type,
                origin: origin,
                color: color,
                density: Number(density),
                pricePerUnit: Number(pricePerUnit),
                description: description,
                available: available,
            };

            const response = await fetch("https://mywoods-api.onrender.com/api/woods", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(raw),
            });

            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

            await response.json();
            handleClose();
            callAPI();
        } catch (error) {
            console.error("Post Error:", error);
        }
    };

    // ________________ DELETE API CALL ________________
    const callDeleteAPI = async () => {
        try {
            const response = await fetch("https://mywoods-api.onrender.com/api/woods/" + id, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

            await response.json();
            handleCloseDelete();
            callAPI();
        } catch (error) {
            console.error("Delete Error:", error);
        }
    };

    // ________________ Edit API CALL ________________
    const callEditAPI = async () => {
        try {
            const raw = {
                name: name,
                description: description,
                type: type,
                origin: origin,
                color: color,
                density: Number(density),
                pricePerUnit: Number(pricePerUnit),
                available: available,
            };
            const response = await fetch("https://mywoods-api.onrender.com/api/woods/" + idData?._id, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(raw),
            });
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
            
            await response.json();
            handleCloseEdit();
            callAPI();
        } catch (error) {
            console.error("Edit Error:", error);
        }
    };

    return (
        <>
            <div className="table-top-container">
                <div className="table-wrapper">
                    <div style={{ display: "flex", justifyContent: "between", alignItems: "center", marginBottom: "25px", flexWrap: "wrap", gap: "15px" }}>
                        <div style={{ flex: 1 }}>
                            <h2 style={{ fontSize: "2rem", margin: 0, display: "flex", alignItems: "center", gap: "10px" }}>
                                <FaTachometerAlt style={{ color: "var(--forest-light)", fontSize: "1.8rem" }} /> 
                                Timber Inventory CMS
                            </h2>
                            <p style={{ margin: "5px 0 0 0", color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                Oversee, add, update, or remove wood species and details from the central system.
                            </p>
                        </div>
                        <Button variant="primary" onClick={handleShow} style={{ height: "fit-content" }}>
                            <FaPlus style={{ marginRight: "8px", fontSize: "12px", verticalAlign: "middle" }} />
                            Add Woods
                        </Button>
                    </div>

                    <div className="table-container">
                        <table className="custom-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Description</th>
                                    <th>Color</th>
                                    <th>Density</th>
                                    <th>Origin</th>
                                    <th>Price Per Unit</th>
                                    <th style={{ textAlign: "center" }}>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="7" style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>
                                            <div style={{ display: "inline-block", border: "3px solid rgba(45, 106, 79, 0.1)", borderTop: "3px solid var(--forest-light)", borderRadius: "50%", width: "24px", height: "24px", animation: "spin 1s linear infinite", marginRight: "10px", verticalAlign: "middle" }}></div>
                                            Loading inventory details...
                                        </td>
                                    </tr>
                                ) : data && data.length > 0 ? (
                                    data.map((item) => (
                                        <tr key={item._id}>
                                            <td style={{ fontWeight: "700", color: "var(--forest-dark)" }}>{item.name}</td>
                                            <td>{item.description}</td>
                                            <td>
                                                <span className="color-badge">
                                                    {item.color}
                                                </span>
                                            </td>
                                            <td>{item.density} kg/m³</td>
                                            <td>{item.origin}</td>
                                            <td style={{ fontWeight: "600", color: "var(--oak-dark)" }}>₹ {item.pricePerUnit}</td>

                                            <td className="action-buttons">
                                                <button className="edit-btn" onClick={() => handleShowEdit(item)}>
                                                    <FaEdit /> Edit
                                                </button>

                                                <button className="delete-btn" onClick={() => handleShowDelete(item._id)}>
                                                    <FaTrash /> Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" style={{ textAlign: "center", padding: "30px", color: "var(--text-muted)" }}>
                                            No woods inventory found. (The backend server might be waking up, please wait a moment!)
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modal for Add Woods */}
            <Modal show={show} onHide={handleClose} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>Add Wood Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Name</label>
                            <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Pine" required />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Origin Country</label>
                            <input type="text" className="form-control" value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder="e.g. Canada" />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Color / Finish</label>
                            <input type="text" className="form-control" value={color} onChange={(e) => setColor(e.target.value)} placeholder="e.g. Honey Yellow" />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Density (kg/m³)</label>
                            <input type="number" className="form-control" value={density} onChange={(e) => setDensity(e.target.value)} placeholder="e.g. 650" />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Price Per Unit (₹)</label>
                            <input type="number" className="form-control" value={pricePerUnit} onChange={(e) => setPricePerUnit(e.target.value)} placeholder="e.g. 75" />
                        </div>
                        <div className="col-md-3 mb-3">
                            <label className="form-label">Wood Type</label>
                            <select className="form-control form-select" value={type} onChange={(e) => setType(e.target.value)} style={{ padding: "12px", border: "1px solid #e0e5e2", backgroundColor: "var(--moss-bg)", borderRadius: "var(--border-radius-sm)" }}>
                                <option value="hardwood">Hardwood</option>
                                <option value="softwood">Softwood</option>
                                <option value="exotic">Exotic</option>
                            </select>
                        </div>
                        <div className="col-md-3 mb-3">
                            <label className="form-label">Availability</label>
                            <select className="form-control form-select" value={available} onChange={(e) => setAvailable(e.target.value === "true")} style={{ padding: "12px", border: "1px solid #e0e5e2", backgroundColor: "var(--moss-bg)", borderRadius: "var(--border-radius-sm)" }}>
                                <option value="true">In Stock</option>
                                <option value="false">Out of Stock</option>
                            </select>
                        </div>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea className="form-control" rows="3" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter details about texture, durability, and usage..." required></textarea>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Cancel</Button>
                    <Button variant="primary" onClick={callPostAPI}>Save Wood</Button>
                </Modal.Footer>
            </Modal>

            {/* Modal for Delete Woods */}
            <Modal show={showDelete} onHide={handleCloseDelete}>
                <Modal.Header closeButton>
                    <Modal.Title>Delete Timber Specimen</Modal.Title>
                </Modal.Header>
                <Modal.Body style={{ fontSize: "1.05rem", padding: "30px 24px" }}>
                    Are you sure you want to remove this timber entry from the database? This action cannot be undone.
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleCloseDelete}>Cancel</Button>
                    <Button variant="danger" onClick={callDeleteAPI}>Delete Entry</Button>
                </Modal.Footer>
            </Modal>

            {/* Modal for Edit Woods */}
            <Modal show={showEdit} onHide={handleCloseEdit} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>Edit Wood Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Name</label>
                            <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Origin Country</label>
                            <input type="text" className="form-control" value={origin} onChange={(e) => setOrigin(e.target.value)} />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Color / Finish</label>
                            <input type="text" className="form-control" value={color} onChange={(e) => setColor(e.target.value)} />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Density (kg/m³)</label>
                            <input type="number" className="form-control" value={density} onChange={(e) => setDensity(e.target.value)} />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Price Per Unit (₹)</label>
                            <input type="number" className="form-control" value={pricePerUnit} onChange={(e) => setPricePerUnit(e.target.value)} />
                        </div>
                        <div className="col-md-3 mb-3">
                            <label className="form-label">Wood Type</label>
                            <select className="form-control form-select" value={type} onChange={(e) => setType(e.target.value)} style={{ padding: "12px", border: "1px solid #e0e5e2", backgroundColor: "var(--moss-bg)", borderRadius: "var(--border-radius-sm)" }}>
                                <option value="hardwood">Hardwood</option>
                                <option value="softwood">Softwood</option>
                                <option value="exotic">Exotic</option>
                            </select>
                        </div>
                        <div className="col-md-3 mb-3">
                            <label className="form-label">Availability</label>
                            <select className="form-control form-select" value={available} onChange={(e) => setAvailable(e.target.value === "true")} style={{ padding: "12px", border: "1px solid #e0e5e2", backgroundColor: "var(--moss-bg)", borderRadius: "var(--border-radius-sm)" }}>
                                <option value="true">In Stock</option>
                                <option value="false">Out of Stock</option>
                            </select>
                        </div>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea className="form-control" rows="3" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleCloseEdit}>Cancel</Button>
                    <Button variant="primary" onClick={callEditAPI}>Save Changes</Button>
                </Modal.Footer>
            </Modal>

            {/* Embedded styles for spinning loader */}
            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </>
    );
};

export default CMS;