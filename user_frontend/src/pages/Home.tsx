import { useNavigate } from "react-router-dom";

export function Home() {
    const navigate = useNavigate();

    function handleClick() {
        navigate('/signin');
    }

  return (
    <div>
      <h1>Home</h1>
      <button onClick = {handleClick}>Go to login</button>
    </div>
  );
}

export default Home;