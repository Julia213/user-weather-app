import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchUsers } from "../features/users/usersSlice";
import UserCard from "../components/UserCard";

const UsersListPage = () => {
  const dispatch = useAppDispatch();
  const { data, loading, error } = useAppSelector((s) => s.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
      {" "}
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>
        User List
      </h1>{" "}
      <div className="user-grid">
        {" "}
        {data.map((user) => (
          <UserCard key={user.login.uuid} user={user} />
        ))}{" "}
      </div>
    </div>
  );
};

export default UsersListPage;
