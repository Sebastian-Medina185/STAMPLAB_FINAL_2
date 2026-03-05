import { useState } from "react";
import { FaUserCircle, FaSignOutAlt, FaPencilAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Modal, Button, Form } from "react-bootstrap";

const NavAdmin = () => {
    const token = localStorage.getItem("token");
    if (!token) return null;

    const [showPerfil, setShowPerfil] = useState(false);
    const [showEditar, setShowEditar] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');

                .nav-avatar-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 6px 10px;
                    border-radius: 12px;
                    transition: background 0.18s;
                    font-family: 'Outfit', sans-serif;
                }
                .nav-avatar-btn:hover { background: #f1f5f9; }

                .nav-logout-btn {
                    display: flex;
                    align-items: center;
                    gap: 7px;
                    background: #1a2540;
                    color: #fff;
                    border: none;
                    border-radius: 10px;
                    padding: 8px 16px;
                    font-size: 13px;
                    font-weight: 600;
                    font-family: 'Outfit', sans-serif;
                    cursor: pointer;
                    transition: all 0.18s;
                    letter-spacing: 0.01em;
                }
                .nav-logout-btn:hover {
                    background: #dc2626;
                    transform: translateY(-1px);
                    box-shadow: 0 4px 12px rgba(220,38,38,0.3);
                }

                .nav-avatar-ring {
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #4f8ef7, #1a2540);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 2px 8px rgba(79,142,247,0.35);
                }
            `}</style>

            {/* ── NAVBAR ── */}
            <header style={{
                height: 64,
                background: "#fff",
                borderBottom: "1px solid #f1f5f9",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 28px",
                boxShadow: "0 1px 8px rgba(0,0,0,0.06)",
                flexShrink: 0,
                fontFamily: "'Outfit', sans-serif",
            }}>
                {/* Brand */}
                <span style={{
                    fontWeight: 800,
                    fontSize: 22,
                    color: "#0f172a",
                    letterSpacing: "-0.03em",
                    fontFamily: "'Outfit', sans-serif",
                }}>
                    Stamp<span style={{ color: "#4f8ef7" }}>Lab</span>
                </span>

                {/* Right side */}
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    {/* Avatar + nombre */}
                    <button className="nav-avatar-btn" onClick={() => setShowPerfil(true)}>
                        <div className="nav-avatar-ring">
                            <FaUserCircle size={22} color="#fff" />
                        </div>
                        <div style={{ textAlign: "left", lineHeight: 1.2 }}>
                            <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#0f172a" }}>Administrador</p>
                            <p style={{ margin: 0, fontSize: 11, color: "#94a3b8", fontWeight: 500 }}>Admin</p>
                        </div>
                    </button>

                    {/* Separador */}
                    <div style={{ width: 1, height: 28, background: "#e2e8f0" }} />

                    {/* Cerrar sesión */}
                    <button className="nav-logout-btn" onClick={handleLogout}>
                        <FaSignOutAlt size={13} />
                        Cerrar Sesión
                    </button>
                </div>
            </header>

            {/* ── MODAL PERFIL ── */}
            <Modal show={showPerfil} onHide={() => setShowPerfil(false)} centered>
                <Modal.Body style={{ padding: "32px 28px", textAlign: "center", fontFamily: "'Outfit', sans-serif" }}>
                    <button
                        onClick={() => setShowPerfil(false)}
                        style={{
                            position: "absolute", top: 12, right: 12,
                            background: "#f1f5f9", border: "none", borderRadius: 8,
                            width: 28, height: 28, cursor: "pointer",
                            color: "#64748b", fontSize: 14, fontWeight: 700,
                        }}
                    >✕</button>

                    <div style={{
                        width: 72, height: 72, borderRadius: "50%",
                        background: "linear-gradient(135deg, #4f8ef7, #1a2540)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        margin: "0 auto 16px",
                        boxShadow: "0 6px 20px rgba(79,142,247,0.3)"
                    }}>
                        <FaUserCircle size={40} color="#fff" />
                    </div>

                    <h6 style={{ margin: 0, fontWeight: 700, fontSize: 17, color: "#0f172a" }}>Pepito Ramírez</h6>
                    <p style={{ margin: "4px 0 20px", color: "#94a3b8", fontSize: 13 }}>pepito@gmail.com</p>

                    <button
                        onClick={() => { setShowPerfil(false); setShowEditar(true); }}
                        style={{
                            display: "inline-flex", alignItems: "center", gap: 8,
                            background: "#1a2540", color: "#fff", border: "none",
                            borderRadius: 10, padding: "10px 24px", fontSize: 13,
                            fontWeight: 600, cursor: "pointer", fontFamily: "'Outfit', sans-serif",
                            transition: "all 0.18s",
                        }}
                    >
                        <FaPencilAlt size={12} /> Editar Información
                    </button>
                </Modal.Body>
            </Modal>

            {/* ── MODAL EDITAR ── */}
            <Modal show={showEditar} onHide={() => setShowEditar(false)} centered>
                <Modal.Header closeButton style={{ borderBottom: "1px solid #f1f5f9", fontFamily: "'Outfit', sans-serif" }}>
                    <Modal.Title style={{ fontWeight: 700, fontSize: 17, color: "#0f172a" }}>
                        Editar Perfil
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body style={{ padding: "24px 28px", fontFamily: "'Outfit', sans-serif" }}>
                    <Form>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                            <Form.Group>
                                <Form.Label style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 4 }}>Nombre</Form.Label>
                                <Form.Control type="text" defaultValue="Pepito Ramírez"
                                    style={{ borderRadius: 8, border: "1.5px solid #e2e8f0", fontSize: 13, fontFamily: "'Outfit', sans-serif", padding: "8px 12px" }} />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 4 }}>Documento</Form.Label>
                                <Form.Control type="text" defaultValue="129292929202020"
                                    style={{ borderRadius: 8, border: "1.5px solid #e2e8f0", fontSize: 13, fontFamily: "'Outfit', sans-serif", padding: "8px 12px" }} />
                            </Form.Group>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                            <Form.Group>
                                <Form.Label style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 4 }}>Correo</Form.Label>
                                <Form.Control type="email" defaultValue="pepito@gmail.com"
                                    style={{ borderRadius: 8, border: "1.5px solid #e2e8f0", fontSize: 13, fontFamily: "'Outfit', sans-serif", padding: "8px 12px" }} />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 4 }}>Teléfono</Form.Label>
                                <Form.Control type="text" defaultValue="3107753241"
                                    style={{ borderRadius: 8, border: "1.5px solid #e2e8f0", fontSize: 13, fontFamily: "'Outfit', sans-serif", padding: "8px 12px" }} />
                            </Form.Group>
                        </div>
                        <Form.Group style={{ marginBottom: 24 }}>
                            <Form.Label style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 4 }}>Contraseña</Form.Label>
                            <Form.Control type="password" defaultValue="12345678"
                                style={{ borderRadius: 8, border: "1.5px solid #e2e8f0", fontSize: 13, fontFamily: "'Outfit', sans-serif", padding: "8px 12px" }} />
                        </Form.Group>
                        <button type="button" style={{
                            width: "100%", background: "#1a2540", color: "#fff", border: "none",
                            borderRadius: 10, padding: "11px", fontSize: 13, fontWeight: 700,
                            cursor: "pointer", fontFamily: "'Outfit', sans-serif", transition: "all 0.18s",
                        }}>
                            Guardar Cambios
                        </button>
                    </Form>
                </Modal.Body>
            </Modal>
        </>
    );
};

export default NavAdmin;