
import { useDispatch } from 'react-redux';
import { saveUser } from '../features/users/userSlice';

function UserCard({ user, index }) {

    const dispatch = useDispatch();

    return (
        <div className="user-card">

            <h3>Sl. No: {index + 1}</h3>

            <img
                src={user.picture.large}
                alt={user.name.first}
            />

            <h2>
                {user.name.first} {user.name.last}
            </h2>

            <p><strong>Email:</strong> {user.email}</p>

            <p><strong>Gender:</strong> {user.gender}</p>

            <p><strong>Country:</strong> {user.location.country}</p>

            <button
                onClick={() => dispatch(saveUser(user))}
            >
                Save
            </button>

        </div>
    );
}

export default UserCard;
