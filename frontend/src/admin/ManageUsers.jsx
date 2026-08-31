import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAllUsers,
  deleteAdminUser,
} from "../services/api";

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const response = await getAllUsers();

      if (response.data.success) {
        setUsers(response.data.users || []);
      }
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message ||
          "Unable to load users"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete ${name}?`)) return;

    try {
      const response = await deleteAdminUser(id);

      if (response.data.success) {
        setUsers((prev) =>
          prev.filter((user) => user._id !== id)
        );

        alert("User deleted successfully");
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to delete user"
      );
    }
  };

  return (
    <div style={styles.page}>
      <Link to="/admin/dashboard" style={styles.back}>
        ← Admin Dashboard
      </Link>

      <div style={styles.header}>
        <div>
          <h1>Manage Users</h1>
          <p>View and manage all users.</p>
        </div>

        <div style={styles.count}>
          {users.length} Users
        </div>
      </div>

      {loading ? (
        <div style={styles.center}>Loading users...</div>
      ) : users.length === 0 ? (
        <div style={styles.empty}>
          <h2>No Users Found</h2>
        </div>
      ) : (
        <div style={styles.table}>
          <div style={styles.tableHeader}>
            <span>User</span>
            <span>Email</span>
            <span>Phone</span>
            <span>Role</span>
            <span>Verification</span>
            <span>Action</span>
          </div>

          {users.map((user) => (
            <div style={styles.row} key={user._id}>
              <div style={styles.user}>
                <div style={styles.avatar}>
                  {user.name?.charAt(0)?.toUpperCase()}
                </div>

                <strong>{user.name}</strong>
              </div>

              <span>{user.email}</span>

              <span>{user.phone || "N/A"}</span>

              <span
                style={{
                  ...styles.role,
                  ...(user.role === "admin"
                    ? styles.admin
                    : user.role === "owner"
                    ? styles.owner
                    : styles.tenant),
                }}
              >
                {user.role}
              </span>

              <span
                style={
                  user.isEmailVerified
                    ? styles.verified
                    : styles.unverified
                }
              >
                {user.isEmailVerified
                  ? "✓ Verified"
                  : "Not Verified"}
              </span>

              {user.role === "admin" ? (
                <span style={styles.protected}>
                  🛡️ Protected
                </span>
              ) : (
                <button
                  onClick={() =>
                    handleDelete(
                      user._id,
                      user.name
                    )
                  }
                  style={styles.delete}
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px",
    background: "#f5f7fb",
    fontFamily: "Arial, sans-serif",
  },

  back: {
    color: "#4f46e5",
    textDecoration: "none",
    fontWeight: "700",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    margin: "25px 0",
  },

  count: {
    background: "#111827",
    color: "#fff",
    padding: "10px 18px",
    borderRadius: "25px",
  },

  table: {
    background: "#fff",
    borderRadius: "18px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,.06)",
  },

  tableHeader: {
    display: "grid",
    gridTemplateColumns: "1.5fr 2fr 1fr .8fr 1.2fr 1fr",
    gap: "15px",
    padding: "18px",
    background: "#111827",
    color: "#fff",
    fontWeight: "700",
    fontSize: "13px",
  },

  row: {
    display: "grid",
    gridTemplateColumns: "1.5fr 2fr 1fr .8fr 1.2fr 1fr",
    gap: "15px",
    padding: "18px",
    alignItems: "center",
    borderBottom: "1px solid #eee",
    fontSize: "14px",
  },

  user: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#eef2ff",
    color: "#4f46e5",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "700",
  },

  role: {
    padding: "6px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "700",
    textTransform: "capitalize",
  },

  admin: {
    background: "#ede9fe",
    color: "#6d28d9",
  },

  owner: {
    background: "#dbeafe",
    color: "#1d4ed8",
  },

  tenant: {
    background: "#dcfce7",
    color: "#166534",
  },

  verified: {
    color: "#15803d",
    fontWeight: "700",
  },

  unverified: {
    color: "#b45309",
    fontWeight: "700",
  },

  protected: {
    color: "#6d28d9",
    fontWeight: "700",
    fontSize: "12px",
  },

  delete: {
    border: "none",
    background: "#fee2e2",
    color: "#dc2626",
    padding: "8px 13px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "700",
  },

  center: {
    background: "#fff",
    padding: "50px",
    borderRadius: "18px",
    textAlign: "center",
  },

  empty: {
    background: "#fff",
    padding: "60px",
    textAlign: "center",
    borderRadius: "18px",
  },
};

export default ManageUsers;