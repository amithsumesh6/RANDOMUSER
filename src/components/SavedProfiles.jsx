
import { useSelector, useDispatch } from 'react-redux';
import { removeUser } from '../features/users/userSlice';

function SavedProfiles() {

    const dispatch = useDispatch();

    const savedUsers = useSelector(
        (state) => state.users.savedUsers
    );

    return (
        <div className="saved-container">

            <h2>Saved Profiles</h2>

            {savedUsers.length === 0 ? (

                <p>No saved profiles yet.</p>

            ) : (

                <div className="user-container">

                    {savedUsers.map((user) => (

                        <div className="user-card" key={user.login.uuid}>

                            <img
                                src={user.picture.large}
                                alt={user.name.first}
                            />

                            <h3>
                                {user.name.first} {user.name.last}
                            </h3>

                            <button
                                onClick={() =>
                                    dispatch(removeUser(user.login.uuid))
                                }
                            >
                                Remove
                            </button>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default SavedProfiles;
