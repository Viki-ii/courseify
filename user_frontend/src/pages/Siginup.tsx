import { useState } from 'react';

export function Signup() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    async function handleSignup() {
        let data = {
            username: username,
            password: password
        }
        let response = 
  return (
    <div>
        <div>
            <label >Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div>
            <label >Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button>Signup</button>
        <p>Already have an account? <a href="/signin">Sign in</a></p>
    </div>
  );
}
