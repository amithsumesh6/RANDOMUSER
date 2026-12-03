
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import {
    fetchRandomUser,
    clearUsers
} from './features/users/userSlice';

import UserList from './components/UserList';
import SavedProfiles from './components/SavedProfiles';
import './App.css';
function Home() {

    const dispatch = useDispatch();

    const { loading } = useSelector(
        (state) => state.users
    );

    return (
        <div className="App">

            <h1>Random User Profile Generator</h1>

            <button
                onClick={() => dispatch(fetchRandomUser())}
                disabled={loading}
            >
                {loading ? 'Generating...' : 'Generate Random User'}
            </button>

            <button onClick={() => dispatch(clearUsers())}>
                Clear Users
            </button>

            <UserList />

        </div>
    );
}

function App() {

    return (
        <BrowserRouter>

            <nav>
                <Link to="/">Home</Link>
                <Link to="/saved">Saved Profiles</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/saved" element={<SavedProfiles />} />
            </Routes>

        </BrowserRouter>
    );
}

export default App;
