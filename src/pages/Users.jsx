import { useEffect, useMemo, useState } from 'react';
import { Search, Star } from 'lucide-react';
import { toast } from 'react-toastify';
import Loader from '../components/common/Loader';
import {
  fetchUsers,
  toggleUserStar,
  toggleUserStatus,
} from '../services/usersService';
import { getInitials } from '../utils/formatters';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const data = await fetchUsers();
        if (active) setUsers(Array.isArray(data) ? data : []);
      } catch (err) {
        if (active) toast.error(err?.message || 'Failed to load users.');
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return users;
    return users.filter((u) => {
      const name = String(u.fullName || u.name || '').toLowerCase();
      const email = String(u.email || '').toLowerCase();
      const phone = String(u.phone || u.phoneNumber || '').toLowerCase();
      return name.includes(query) || email.includes(query) || phone.includes(query);
    });
  }, [users, searchQuery]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    setSearchQuery(searchInput);
  }

  async function handleToggleStatus(user) {
    const currentStatus =
      String(user.status || '').toLowerCase() === 'active' ? 'active' : 'inactive';
    setUpdatingId(user.id);
    try {
      const nextStatus = await toggleUserStatus(user.id, currentStatus);
      setUsers((prev) =>
        prev.map((item) =>
          item.id === user.id ? { ...item, status: nextStatus } : item
        )
      );
      toast.success(
        `User marked as ${nextStatus === 'active' ? 'Active' : 'Inactive'}.`
      );
    } catch (err) {
      toast.error(err?.message || 'Failed to update user status.');
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleToggleStar(user) {
    const currentStarred = Boolean(user.starred);
    setUpdatingId(user.id);
    try {
      const nextStarred = await toggleUserStar(user.id, currentStarred);
      setUsers((prev) =>
        prev.map((item) =>
          item.id === user.id ? { ...item, starred: nextStarred } : item
        )
      );
      toast.success(nextStarred ? 'User starred.' : 'User unstarred.');
    } catch (err) {
      toast.error(err?.message || 'Failed to update star status.');
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div>
      <h1 className="page-title">Users</h1>

      <div className="card">
        <form className="search-bar" onSubmit={handleSearchSubmit}>
          <input
            type="text"
            className="form-input"
            placeholder="Search by Name / Email / Phone Number"
            value={searchInput}
            onChange={(e) => {
              const value = e.target.value;
              setSearchInput(value);
              if (value === '') setSearchQuery('');
            }}
          />
          <button
            type="submit"
            className="search-submit-btn"
            aria-label="Search users"
            title="Search"
          >
            <Search size={18} />
          </button>
        </form>

        {loading ? (
          <Loader text="Loading users..." />
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Sl No.</th>
                  <th>Photo</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Phone Number</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="table-empty">
                      No users found.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user, index) => {
                    const displayName = user.fullName || user.name || '—';
                    const isActive =
                      String(user.status || '').toLowerCase() === 'active';
                    const isStarred = Boolean(user.starred);
                    const isBusy = updatingId === user.id;

                    return (
                      <tr key={user.id}>
                        <td>
                          <div
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '8px',
                            }}
                          >
                            <span
                              style={{
                                width: '14px',
                                height: '14px',
                                borderRadius: '50%',
                                border: '1.5px solid #9ca3af',
                                display: 'inline-block',
                                flexShrink: 0,
                              }}
                              aria-hidden="true"
                            />
                            <span>{index + 1}</span>
                          </div>
                        </td>
                        <td>
                          {user.photoUrl ? (
                            <img
                              src={user.photoUrl}
                              alt={displayName}
                              style={{
                                width: '40px',
                                height: '40px',
                                objectFit: 'cover',
                                borderRadius: '6px',
                                border: '1px solid var(--border-default)',
                                display: 'block',
                              }}
                            />
                          ) : (
                            <div
                              style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '6px',
                                backgroundColor: '#e5e7eb',
                                color: 'var(--color-heading)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '13px',
                                fontWeight: 600,
                              }}
                            >
                              {getInitials(displayName === '—' ? '' : displayName)}
                            </div>
                          )}
                        </td>
                        <td>{displayName}</td>
                        <td>{user.email || '—'}</td>
                        <td>{user.phone || user.phoneNumber || '—'}</td>
                        <td>
                          <div
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '10px',
                            }}
                          >
                            <button
                              type="button"
                              className={`status-pill${isActive ? '' : ' inactive'}`}
                              onClick={() => handleToggleStatus(user)}
                              disabled={isBusy}
                            >
                              {isActive ? 'Active' : 'Inactive'}
                            </button>
                            <button
                              type="button"
                              className={`icon-circle-btn${isStarred ? ' starred' : ''}`}
                              onClick={() => handleToggleStar(user)}
                              disabled={isBusy}
                              aria-label={isStarred ? 'Unstar user' : 'Star user'}
                              title={isStarred ? 'Starred' : 'Star user'}
                            >
                              <Star
                                size={16}
                                fill={isStarred ? 'currentColor' : 'none'}
                              />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
