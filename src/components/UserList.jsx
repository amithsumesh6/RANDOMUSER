
import { useSelector } from 'react-redux';
import UserCard from './UserCard';

function UserList() {

    const { users, loading, error } = useSelector(
        (state) => state.users
    );

    if (loading) {
        return <h3>Loading users...</h3>;
    }

    if (error) {
        return <h3>{error}</h3>;
    }

    return (
        <div className="user-container">

            {users.map((user, index) => (
                <UserCard
                    key={user.login.uuid}
                    user={user}
                    index={index}
                />
            ))}

        </div>
    );
}

export default UserList;
